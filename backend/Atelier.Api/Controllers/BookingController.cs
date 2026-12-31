using System.Security.Cryptography;
using Atelier.Api.Data;
using Atelier.Api.Models;
using Atelier.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;

namespace Atelier.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingController : ControllerBase
{
    private readonly AtelierDbContext _db;
    private readonly AvailabilityService _availability;
    private readonly ScheduleOptions _schedule;
    private readonly INotificationService _notifications;
    private readonly ILogger<BookingController> _logger;

    private static readonly SemaphoreSlim BookingWriteLock = new(1, 1);

    public BookingController(
        AtelierDbContext db,
        AvailabilityService availability,
        ScheduleOptions schedule,
        INotificationService notifications,
        ILogger<BookingController> logger)
    {
        _db = db;
        _availability = availability;
        _schedule = schedule;
        _notifications = notifications;
        _logger = logger;
    }

    [HttpGet("available")]
    public async Task<ActionResult<DayAvailabilityDto>> GetAvailable(
        [FromQuery] string date,
        [FromQuery] int serviceId = 1,
        CancellationToken ct = default)
    {
        if (!DateOnly.TryParse(date, out var parsedDate))
            return BadRequest(new { error = "Invalid date format. Use YYYY-MM-DD." });

        var service = await _db.Services.AsNoTracking().FirstOrDefaultAsync(s => s.Id == serviceId && s.IsActive, ct);
        var durationMin = service?.DurationMinutes ?? _schedule.DefaultDurationMinutes;

        var isoDate = parsedDate.ToString("yyyy-MM-dd");
        var activeBookings = await _db.Bookings
            .AsNoTracking()
            .Where(b => b.Date == isoDate && b.Status != BookingStatus.Cancelled)
            .Select(b => new BusyInterval(b.StartMinute, b.EndMinute))
            .ToListAsync(ct);

        var result = _availability.BuildDayAvailability(isoDate, serviceId, durationMin, activeBookings, _schedule.GetLocalNow());
        return Ok(result);
    }

    [HttpGet("month")]
    public async Task<ActionResult<MonthAvailabilityDto>> GetMonth(
        [FromQuery] int year,
        [FromQuery] int month,
        [FromQuery] int serviceId = 1,
        CancellationToken ct = default)
    {
        if (year < 2024 || year > 2035 || month < 1 || month > 12)
            return BadRequest(new { error = "Invalid year or month." });

        var service = await _db.Services.AsNoTracking().FirstOrDefaultAsync(s => s.Id == serviceId && s.IsActive, ct);
        var durationMin = service?.DurationMinutes ?? _schedule.DefaultDurationMinutes;

        var prefix = $"{year:D4}-{month:D2}-";
        var bookings = await _db.Bookings
            .AsNoTracking()
            .Where(b => b.Date.StartsWith(prefix) && b.Status != BookingStatus.Cancelled)
            .Select(b => new { b.Date, b.StartMinute, b.EndMinute })
            .ToListAsync(ct);

        var map = bookings
            .GroupBy(b => b.Date)
            .ToDictionary(g => g.Key, g => g.Select(x => new BusyInterval(x.StartMinute, x.EndMinute)).ToList());

        var result = _availability.BuildMonthAvailability(year, month, serviceId, durationMin, map, _schedule.GetLocalNow());
        return Ok(result);
    }

    [EnableRateLimiting("booking")]
    [HttpPost]
    public async Task<ActionResult<BookingResponseDto>> Create([FromBody] CreateBookingRequest req, CancellationToken ct)
    {
        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        if (!DateOnly.TryParse(req.Date, out var parsedDate))
            return BadRequest(new { error = "Invalid date format." });

        int startMinute;
        try
        {
            startMinute = AvailabilityService.ParseTimeToMinutes(req.Time);
        }
        catch
        {
            return BadRequest(new { error = "Invalid time format. Use HH:mm." });
        }

        if (!_availability.IsSlotAligned(startMinute))
            return BadRequest(new { error = $"Start time must be aligned to {_schedule.SlotStepMinutes}-minute intervals between 08:00 and 20:00." });

        var service = await _db.Services.AsNoTracking().FirstOrDefaultAsync(s => s.Id == req.ServiceId && s.IsActive, ct);
        if (service is null)
            return NotFound(new { error = "Selected service does not exist." });

        var durationMin = service.DurationMinutes;
        var endMinute = startMinute + durationMin;

        if (!_availability.IsWithinWorkingHours(startMinute, durationMin))
            return BadRequest(new { error = "Appointment must fit within working hours (08:00–20:00)." });

        var isoDate = parsedDate.ToString("yyyy-MM-dd");
        var localNow = _schedule.GetLocalNow();

        await BookingWriteLock.WaitAsync(ct);
        BookingEntity booking;
        try
        {
            var activeBookings = await _db.Bookings
                .AsNoTracking()
                .Where(b => b.Date == isoDate && b.Status != BookingStatus.Cancelled)
                .Select(b => new BusyInterval(b.StartMinute, b.EndMinute))
                .ToListAsync(ct);

            if (!_availability.IsSlotAvailable(isoDate, startMinute, durationMin, activeBookings, localNow))
            {
                return Conflict(new
                {
                    error = "Selected time slot overlaps an existing booking or is outside available hours.",
                    code = "SLOT_UNAVAILABLE"
                });
            }

            // Upsert CRM Client record directly in PostgreSQL FIRST
            var cleanName = req.Name.Trim();
            var cleanEmail = req.Email.Trim().ToLowerInvariant();
            var cleanPhone = req.Phone.Trim();
            var normPhone = DbSeeder.NormalizePhone(cleanPhone);

            var client = await _db.Clients.FirstOrDefaultAsync(c =>
                (normPhone.Length >= 7 && c.NormalizedPhone == normPhone) || c.Email == cleanEmail, ct);

            if (client is null)
            {
                client = new ClientEntity
                {
                    FullName = cleanName,
                    Phone = cleanPhone,
                    NormalizedPhone = normPhone,
                    Email = cleanEmail,
                    Source = "Онлайн-запис",
                    CreatedAtUtc = DateTime.UtcNow
                };
                _db.Clients.Add(client);
                await _db.SaveChangesAsync(ct);
            }
            else
            {
                client.FullName = cleanName;
                client.Phone = cleanPhone;
                client.NormalizedPhone = normPhone;
                client.Email = cleanEmail;
                client.UpdatedAtUtc = DateTime.UtcNow;
            }

            var refCode = await GenerateUniqueCodeAsync(ct);

            booking = new BookingEntity
            {
                ReferenceCode = refCode,
                ServiceId = service.Id,
                ClientId = client.Id,
                Date = isoDate,
                StartMinute = startMinute,
                EndMinute = endMinute,
                DurationMinutes = durationMin,
                ClientName = cleanName,
                ClientEmail = cleanEmail,
                ClientPhone = cleanPhone,
                Notes = string.IsNullOrWhiteSpace(req.Notes) ? null : req.Notes.Trim(),
                Status = BookingStatus.Confirmed,
                TotalPricePln = service.PricePln,
                CreatedAtUtc = DateTime.UtcNow
            };

            _db.Bookings.Add(booking);
            await _db.SaveChangesAsync(ct);
        }
        finally
        {
            BookingWriteLock.Release();
        }

        _logger.LogInformation("Saved booking {Code} (Client #{ClientId}) to PostgreSQL for {Date} {Start}-{End}",
            booking.ReferenceCode, booking.ClientId, booking.Date,
            AvailabilityService.FormatMinutesToTime(booking.StartMinute),
            AvailabilityService.FormatMinutesToTime(booking.EndMinute));

        _notifications.EnqueueNewBooking(booking, service);

        return CreatedAtAction(nameof(GetByCode), new { code = booking.ReferenceCode }, MapToDto(booking, service));
    }

    [HttpGet("by-code/{code}")]
    public async Task<ActionResult<BookingResponseDto>> GetByCode(string code, CancellationToken ct)
    {
        var normalized = code.Trim().ToUpperInvariant();
        var booking = await _db.Bookings
            .AsNoTracking()
            .Include(b => b.Service)
            .FirstOrDefaultAsync(b => b.ReferenceCode == normalized, ct);

        if (booking is null || booking.Service is null)
            return NotFound(new { error = "Booking not found." });

        return Ok(MapToDto(booking, booking.Service));
    }

    [HttpDelete("by-code/{code}")]
    public async Task<IActionResult> CancelByCode(string code, CancellationToken ct)
    {
        var normalized = code.Trim().ToUpperInvariant();
        var booking = await _db.Bookings.FirstOrDefaultAsync(b => b.ReferenceCode == normalized, ct);

        if (booking is null)
            return NotFound(new { error = "Booking not found." });

        booking.Status = BookingStatus.Cancelled;
        booking.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);

        _notifications.EnqueueBookingCancelled(booking);

        return Ok(new { message = "Booking cancelled", code = booking.ReferenceCode });
    }

    [Authorize(Roles = "Admin")]
    [HttpGet]
    public async Task<ActionResult<List<BookingResponseDto>>> GetAllAdmin(
        [FromQuery] string? status = null,
        [FromQuery] string? date = null,
        [FromQuery] string? search = null,
        CancellationToken ct = default)
    {
        var query = _db.Bookings.AsNoTracking().Include(b => b.Service).AsQueryable();

        if (!string.IsNullOrWhiteSpace(date))
            query = query.Where(b => b.Date == date);

        if (!string.IsNullOrWhiteSpace(status) && Enum.TryParse<BookingStatus>(status, true, out var parsedStatus))
            query = query.Where(b => b.Status == parsedStatus);

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim().ToLowerInvariant();
            query = query.Where(b =>
                b.ReferenceCode.ToLower().Contains(term) ||
                b.ClientName.ToLower().Contains(term) ||
                b.ClientPhone.ToLower().Contains(term) ||
                b.ClientEmail.ToLower().Contains(term) ||
                (b.Notes != null && b.Notes.ToLower().Contains(term)));
        }

        var rows = await query
            .OrderByDescending(b => b.Date)
            .ThenBy(b => b.StartMinute)
            .Take(500)
            .ToListAsync(ct);

        return Ok(rows.Where(r => r.Service is not null).Select(r => MapToDto(r, r.Service!)).ToList());
    }

    [Authorize(Roles = "Admin")]
    [HttpPatch("{id:int}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateBookingStatusRequest req, CancellationToken ct)
    {
        if (!Enum.TryParse<BookingStatus>(req.Status, true, out var newStatus))
            return BadRequest(new { error = "Invalid status. Use Confirmed, Cancelled, or Completed." });

        var booking = await _db.Bookings.Include(b => b.Service).FirstOrDefaultAsync(b => b.Id == id, ct);
        if (booking is null) return NotFound();

        booking.Status = newStatus;
        booking.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);

        return Ok(booking.Service is null ? null : MapToDto(booking, booking.Service));
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:int}")]
    public async Task<ActionResult<BookingResponseDto>> UpdateBooking(int id, [FromBody] UpdateBookingRequest req, CancellationToken ct)
    {
        var booking = await _db.Bookings.Include(b => b.Service).FirstOrDefaultAsync(b => b.Id == id, ct);
        if (booking is null) return NotFound();

        if (req.ServiceId.HasValue && req.ServiceId.Value != booking.ServiceId)
        {
            var newSrv = await _db.Services.FirstOrDefaultAsync(s => s.Id == req.ServiceId.Value && s.IsActive, ct);
            if (newSrv is null) return NotFound(new { error = "Service not found." });
            booking.ServiceId = newSrv.Id;
            booking.Service = newSrv;
            booking.DurationMinutes = newSrv.DurationMinutes;
            booking.TotalPricePln = newSrv.PricePln;
            booking.EndMinute = booking.StartMinute + newSrv.DurationMinutes;
        }

        if (!string.IsNullOrWhiteSpace(req.Date) && DateOnly.TryParse(req.Date, out var parsedDate))
            booking.Date = parsedDate.ToString("yyyy-MM-dd");

        if (!string.IsNullOrWhiteSpace(req.Time))
        {
            try
            {
                var newStart = AvailabilityService.ParseTimeToMinutes(req.Time);
                booking.StartMinute = newStart;
                booking.EndMinute = newStart + booking.DurationMinutes;
            }
            catch
            {
                return BadRequest(new { error = "Invalid time format. Use HH:mm." });
            }
        }

        if (!string.IsNullOrWhiteSpace(req.Status) && Enum.TryParse<BookingStatus>(req.Status, true, out var newStatus))
            booking.Status = newStatus;

        booking.Notes = string.IsNullOrWhiteSpace(req.Notes) ? null : req.Notes.Trim();
        booking.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);

        return Ok(MapToDto(booking, booking.Service!));
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> CancelAdmin(int id, CancellationToken ct)
    {
        var booking = await _db.Bookings.FirstOrDefaultAsync(b => b.Id == id, ct);
        if (booking is null) return NotFound();

        booking.Status = BookingStatus.Cancelled;
        booking.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);
        return NoContent();
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:int}/permanent")]
    public async Task<IActionResult> DeletePermanentAdmin(int id, CancellationToken ct)
    {
        var booking = await _db.Bookings.FirstOrDefaultAsync(b => b.Id == id, ct);
        if (booking is null) return NotFound();

        _db.Bookings.Remove(booking);
        await _db.SaveChangesAsync(ct);
        return NoContent();
    }

    private async Task<string> GenerateUniqueCodeAsync(CancellationToken ct)
    {
        for (var i = 0; i < 12; i++)
        {
            var num = RandomNumberGenerator.GetInt32(1000, 9999);
            var candidate = $"AP-{num}";
            var exists = await _db.Bookings.AnyAsync(b => b.ReferenceCode == candidate, ct);
            if (!exists) return candidate;
        }
        return $"AP-{Guid.NewGuid().ToString("N")[..6].ToUpperInvariant()}";
    }

    public static BookingResponseDto MapToDto(BookingEntity b, ServiceEntity s) => new(
        b.Id,
        b.ReferenceCode,
        b.ServiceId,
        b.ClientId,
        new LocalizedTextDto(s.TitleUa, s.TitlePl, s.TitleEn),
        b.Date,
        AvailabilityService.FormatMinutesToTime(b.StartMinute),
        AvailabilityService.FormatMinutesToTime(b.EndMinute),
        b.DurationMinutes,
        b.TotalPricePln,
        b.ClientName,
        b.ClientEmail,
        b.ClientPhone,
        b.Notes,
        b.Status.ToString(),
        b.CreatedAtUtc,
        b.UpdatedAtUtc
    );
}

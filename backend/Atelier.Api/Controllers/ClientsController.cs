using Atelier.Api.Data;
using Atelier.Api.Models;
using Atelier.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Atelier.Api.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/[controller]")]
public class ClientsController : ControllerBase
{
    private readonly AtelierDbContext _db;
    private readonly ScheduleOptions _schedule;

    public ClientsController(AtelierDbContext db, ScheduleOptions schedule)
    {
        _db = db;
        _schedule = schedule;
    }

    [HttpGet("overview")]
    public async Task<ActionResult<CrmOverviewDto>> GetOverview(CancellationToken ct)
    {
        var todayIso = DateOnly.FromDateTime(_schedule.GetLocalNow()).ToString("yyyy-MM-dd");

        var clients = await _db.Clients.AsNoTracking()
            .Include(c => c.Bookings)
            .ToListAsync(ct);

        var bookings = await _db.Bookings.AsNoTracking()
            .Include(b => b.Service)
            .ToListAsync(ct);

        var reviews = await _db.Reviews.AsNoTracking().ToListAsync(ct);

        var repeatClients = clients.Count(c =>
            c.Bookings.Count(b => b.Status != BookingStatus.Cancelled) >= 2);

        var upcoming = bookings
            .Where(b => b.Status == BookingStatus.Confirmed && string.CompareOrdinal(b.Date, todayIso) >= 0)
            .OrderBy(b => b.Date)
            .ThenBy(b => b.StartMinute)
            .ToList();

        var completed = bookings.Where(b => b.Status == BookingStatus.Completed).ToList();
        var cancelled = bookings.Where(b => b.Status == BookingStatus.Cancelled).ToList();

        var topServices = bookings
            .Where(b => b.Status != BookingStatus.Cancelled && b.Service != null)
            .GroupBy(b => b.ServiceId)
            .Select(g =>
            {
                var s = g.First().Service!;
                return new ServiceStatsDto(
                    g.Key,
                    new LocalizedTextDto(s.TitleUa, s.TitlePl, s.TitleEn),
                    g.Count(),
                    g.Sum(x => x.TotalPricePln)
                );
            })
            .OrderByDescending(x => x.BookingsCount)
            .ThenByDescending(x => x.RevenuePln)
            .ToList();

        var approvedReviews = reviews.Where(r => r.IsApproved).ToList();
        var avgRating = approvedReviews.Count > 0 ? Math.Round(approvedReviews.Average(r => r.Rating), 2) : 5.0;

        return Ok(new CrmOverviewDto(
            clients.Count,
            repeatClients,
            bookings.Count,
            upcoming.Count,
            completed.Count,
            cancelled.Count,
            completed.Sum(b => b.TotalPricePln),
            upcoming.Sum(b => b.TotalPricePln),
            reviews.Count,
            reviews.Count(r => !r.IsApproved),
            avgRating,
            topServices,
            upcoming.Take(8).Where(b => b.Service != null).Select(b => BookingController.MapToDto(b, b.Service!)).ToList()
        ));
    }

    [HttpGet]
    public async Task<ActionResult<List<ClientSummaryDto>>> GetAll([FromQuery] string? search = null, CancellationToken ct = default)
    {
        var todayIso = DateOnly.FromDateTime(_schedule.GetLocalNow()).ToString("yyyy-MM-dd");

        var query = _db.Clients.AsNoTracking()
            .Include(c => c.Bookings)
            .Include(c => c.Notes)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim().ToLowerInvariant();
            var norm = DbSeeder.NormalizePhone(term);
            query = query.Where(c =>
                c.FullName.ToLower().Contains(term) ||
                c.Email.ToLower().Contains(term) ||
                c.Phone.ToLower().Contains(term) ||
                (norm.Length >= 3 && c.NormalizedPhone.Contains(norm)) ||
                (c.Tags != null && c.Tags.ToLower().Contains(term)) ||
                (c.SkinType != null && c.SkinType.ToLower().Contains(term)));
        }

        var list = await query.OrderByDescending(c => c.UpdatedAtUtc ?? c.CreatedAtUtc).ToListAsync(ct);

        var dtos = list.Select(c =>
        {
            var active = c.Bookings.Where(b => b.Status != BookingStatus.Cancelled).ToList();
            var completed = c.Bookings.Where(b => b.Status == BookingStatus.Completed).ToList();
            var cancelled = c.Bookings.Where(b => b.Status == BookingStatus.Cancelled).ToList();
            var lastVisit = active
                .Where(b => string.CompareOrdinal(b.Date, todayIso) <= 0)
                .OrderByDescending(b => b.Date)
                .Select(b => b.Date)
                .FirstOrDefault();
            var nextVisit = c.Bookings
                .Where(b => b.Status == BookingStatus.Confirmed && string.CompareOrdinal(b.Date, todayIso) >= 0)
                .OrderBy(b => b.Date)
                .ThenBy(b => b.StartMinute)
                .Select(b => $"{b.Date} {AvailabilityService.FormatMinutesToTime(b.StartMinute)}")
                .FirstOrDefault();

            return new ClientSummaryDto(
                c.Id,
                c.FullName,
                c.Phone,
                c.Email,
                c.SkinType,
                c.Allergies,
                c.Preferences,
                c.Tags,
                c.Source,
                active.Count,
                completed.Count,
                cancelled.Count,
                active.Sum(b => b.TotalPricePln),
                c.Notes.Count,
                lastVisit,
                nextVisit,
                c.CreatedAtUtc
            );
        }).ToList();

        return Ok(dtos);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ClientDetailDto>> GetById(int id, CancellationToken ct)
    {
        var todayIso = DateOnly.FromDateTime(_schedule.GetLocalNow()).ToString("yyyy-MM-dd");

        var c = await _db.Clients.AsNoTracking()
            .Include(x => x.Bookings)
                .ThenInclude(b => b.Service)
            .Include(x => x.Notes)
            .FirstOrDefaultAsync(x => x.Id == id, ct);

        if (c is null) return NotFound(new { error = "Client not found." });

        var active = c.Bookings.Where(b => b.Status != BookingStatus.Cancelled).ToList();
        var completed = c.Bookings.Where(b => b.Status == BookingStatus.Completed).ToList();
        var cancelled = c.Bookings.Where(b => b.Status == BookingStatus.Cancelled).ToList();
        var lastVisit = active
            .Where(b => string.CompareOrdinal(b.Date, todayIso) <= 0)
            .OrderByDescending(b => b.Date)
            .Select(b => b.Date)
            .FirstOrDefault();
        var nextVisit = c.Bookings
            .Where(b => b.Status == BookingStatus.Confirmed && string.CompareOrdinal(b.Date, todayIso) >= 0)
            .OrderBy(b => b.Date)
            .ThenBy(b => b.StartMinute)
            .Select(b => $"{b.Date} {AvailabilityService.FormatMinutesToTime(b.StartMinute)}")
            .FirstOrDefault();

        return Ok(new ClientDetailDto(
            c.Id,
            c.FullName,
            c.Phone,
            c.Email,
            c.SkinType,
            c.Allergies,
            c.Preferences,
            c.Tags,
            c.Source,
            active.Count,
            completed.Count,
            cancelled.Count,
            active.Sum(b => b.TotalPricePln),
            lastVisit,
            nextVisit,
            c.CreatedAtUtc,
            c.UpdatedAtUtc,
            c.Bookings
                .OrderByDescending(b => b.Date)
                .ThenByDescending(b => b.StartMinute)
                .Where(b => b.Service != null)
                .Select(b => BookingController.MapToDto(b, b.Service!))
                .ToList(),
            c.Notes
                .OrderByDescending(n => n.CreatedAtUtc)
                .Select(n => new ClientNoteDto(n.Id, n.ClientId, n.AuthorUsername, n.Content, n.CreatedAtUtc, n.UpdatedAtUtc))
                .ToList()
        ));
    }

    [HttpPost]
    public async Task<ActionResult<ClientDetailDto>> Create([FromBody] UpsertClientRequest req, CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);

        var entity = new ClientEntity
        {
            FullName = req.FullName.Trim(),
            Phone = req.Phone.Trim(),
            NormalizedPhone = DbSeeder.NormalizePhone(req.Phone),
            Email = req.Email.Trim().ToLowerInvariant(),
            SkinType = CleanOpt(req.SkinType),
            Allergies = CleanOpt(req.Allergies),
            Preferences = CleanOpt(req.Preferences),
            Tags = CleanOpt(req.Tags),
            Source = string.IsNullOrWhiteSpace(req.Source) ? "Додано вручну" : req.Source.Trim(),
            CreatedAtUtc = DateTime.UtcNow
        };

        _db.Clients.Add(entity);
        await _db.SaveChangesAsync(ct);

        return await GetById(entity.Id, ct);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ClientDetailDto>> Update(int id, [FromBody] UpsertClientRequest req, CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);

        var entity = await _db.Clients.FirstOrDefaultAsync(c => c.Id == id, ct);
        if (entity is null) return NotFound();

        entity.FullName = req.FullName.Trim();
        entity.Phone = req.Phone.Trim();
        entity.NormalizedPhone = DbSeeder.NormalizePhone(req.Phone);
        entity.Email = req.Email.Trim().ToLowerInvariant();
        entity.SkinType = CleanOpt(req.SkinType);
        entity.Allergies = CleanOpt(req.Allergies);
        entity.Preferences = CleanOpt(req.Preferences);
        entity.Tags = CleanOpt(req.Tags);
        if (!string.IsNullOrWhiteSpace(req.Source))
            entity.Source = req.Source.Trim();
        entity.UpdatedAtUtc = DateTime.UtcNow;

        await _db.SaveChangesAsync(ct);
        return await GetById(entity.Id, ct);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var entity = await _db.Clients.FirstOrDefaultAsync(c => c.Id == id, ct);
        if (entity is null) return NotFound();

        _db.Clients.Remove(entity);
        await _db.SaveChangesAsync(ct);
        return NoContent();
    }

    [HttpPost("{id:int}/notes")]
    public async Task<ActionResult<ClientNoteDto>> AddNote(int id, [FromBody] UpsertClientNoteRequest req, CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);

        var exists = await _db.Clients.AnyAsync(c => c.Id == id, ct);
        if (!exists) return NotFound();

        var note = new ClientNoteEntity
        {
            ClientId = id,
            AuthorUsername = User.Identity?.Name ?? "ADMIN",
            Content = req.Content.Trim(),
            CreatedAtUtc = DateTime.UtcNow
        };

        _db.ClientNotes.Add(note);
        await _db.SaveChangesAsync(ct);

        return Ok(new ClientNoteDto(note.Id, note.ClientId, note.AuthorUsername, note.Content, note.CreatedAtUtc, note.UpdatedAtUtc));
    }

    [HttpPut("{id:int}/notes/{noteId:int}")]
    public async Task<ActionResult<ClientNoteDto>> UpdateNote(int id, int noteId, [FromBody] UpsertClientNoteRequest req, CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);

        var note = await _db.ClientNotes.FirstOrDefaultAsync(n => n.Id == noteId && n.ClientId == id, ct);
        if (note is null) return NotFound();

        note.Content = req.Content.Trim();
        note.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);

        return Ok(new ClientNoteDto(note.Id, note.ClientId, note.AuthorUsername, note.Content, note.CreatedAtUtc, note.UpdatedAtUtc));
    }

    [HttpDelete("{id:int}/notes/{noteId:int}")]
    public async Task<IActionResult> DeleteNote(int id, int noteId, CancellationToken ct)
    {
        var note = await _db.ClientNotes.FirstOrDefaultAsync(n => n.Id == noteId && n.ClientId == id, ct);
        if (note is null) return NotFound();

        _db.ClientNotes.Remove(note);
        await _db.SaveChangesAsync(ct);
        return NoContent();
    }

    private static string? CleanOpt(string? s) =>
        string.IsNullOrWhiteSpace(s) ? null : s.Trim();
}

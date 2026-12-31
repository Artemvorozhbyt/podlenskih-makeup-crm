using Atelier.Api.Data;
using Atelier.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Atelier.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    private readonly AtelierDbContext _db;
    private readonly ScheduleOptions _schedule;
    private readonly INotificationService _notifications;
    private readonly IConfiguration _config;

    public HealthController(
        AtelierDbContext db,
        ScheduleOptions schedule,
        INotificationService notifications,
        IConfiguration config)
    {
        _db = db;
        _schedule = schedule;
        _notifications = notifications;
        _config = config;
    }

    [HttpGet]
    public async Task<IActionResult> Get(CancellationToken ct)
    {
        var canConnect = await _db.Database.CanConnectAsync(ct);
        var bookingCount = canConnect ? await _db.Bookings.CountAsync(ct) : 0;
        var clientCount = canConnect ? await _db.Clients.CountAsync(ct) : 0;
        var reviewCount = canConnect ? await _db.Reviews.CountAsync(ct) : 0;
        var provider = _config["Database:Provider"] ?? "PostgreSQL";

        return Ok(new
        {
            status = canConnect ? "healthy" : "degraded",
            studio = "PODLENSKIH Makeup Artist — STUDIO048, Mikołowska 9, Katowice",
            databaseProvider = provider,
            databaseConnected = canConnect,
            workHours = $"{_schedule.WorkStartHour:D2}:00–{_schedule.WorkEndHour:D2}:00",
            defaultDurationMinutes = _schedule.DefaultDurationMinutes,
            slotStepMinutes = _schedule.SlotStepMinutes,
            totalBookings = bookingCount,
            totalClients = clientCount,
            totalReviews = reviewCount,
            notifications = new
            {
                telegramConfigured = _notifications.IsTelegramConfigured,
                emailConfigured = _notifications.IsEmailConfigured
            },
            serverTimeUtc = DateTime.UtcNow
        });
    }
}

using Atelier.Api.Models;
using Atelier.Api.Services;

namespace Atelier.Tests;

public class AvailabilityServiceTests
{
    private static AvailabilityService CreateService() => new(new ScheduleOptions
    {
        WorkStartHour = 8,
        WorkEndHour = 20,
        SlotStepMinutes = 30,
        DefaultDurationMinutes = 90
    });

    [Fact]
    public void WorkingHours_90MinService_StartsAt0800AndEndsLatestAt1830()
    {
        var svc = CreateService();
        var futureDate = "2027-03-15";
        var now = new DateTime(2027, 3, 1, 9, 0, 0);

        var day = svc.BuildDayAvailability(futureDate, 1, 90, Array.Empty<BusyInterval>(), now);

        Assert.Equal("08:00", day.WorkStart);
        Assert.Equal("20:00", day.WorkEnd);
        Assert.Equal("08:00", day.Slots.First().Time);
        Assert.Equal("09:30", day.Slots.First().EndTime);
        Assert.Equal("18:30", day.Slots.Last().Time);
        Assert.Equal("20:00", day.Slots.Last().EndTime);
        Assert.False(svc.IsWithinWorkingHours(19 * 60, 90)); // 19:00-20:30 exceeds 20:00
        Assert.True(svc.IsWithinWorkingHours(18 * 60 + 30, 90)); // 18:30-20:00 exact fit
    }

    [Fact]
    public void BookingAt1000For90Min_BlocksAllOverlapping90MinStarts()
    {
        var svc = CreateService();
        var futureDate = "2027-03-15";
        var now = new DateTime(2027, 3, 1, 9, 0, 0);

        // Existing booking: 10:00 -> 11:30
        var existing = new[] { new BusyInterval(10 * 60, 11 * 60 + 30) };
        var day = svc.BuildDayAvailability(futureDate, 1, 90, existing, now);

        // 08:30-10:00 touches boundary, should be AVAILABLE
        Assert.Contains("08:30", day.AvailableTimes);

        // 09:00-10:30, 09:30-11:00, 10:00-11:30, 10:30-12:00, 11:00-12:30 MUST be BLOCKED
        Assert.DoesNotContain("09:00", day.AvailableTimes);
        Assert.DoesNotContain("09:30", day.AvailableTimes);
        Assert.DoesNotContain("10:00", day.AvailableTimes);
        Assert.DoesNotContain("10:30", day.AvailableTimes);
        Assert.DoesNotContain("11:00", day.AvailableTimes);

        // 11:30-13:00 starts right after previous ends, should be AVAILABLE
        Assert.Contains("11:30", day.AvailableTimes);
    }

    [Fact]
    public void BookingAt1000For90Min_AllowsShort45MinServiceAt0900()
    {
        var svc = CreateService();
        var futureDate = "2027-03-15";
        var now = new DateTime(2027, 3, 1, 9, 0, 0);
        var existing = new[] { new BusyInterval(10 * 60, 11 * 60 + 30) };

        // 45-min Brow Architecture at 09:00 runs 09:00-09:45 (does not overlap 10:00-11:30)
        Assert.True(svc.IsSlotAvailable(futureDate, 9 * 60, 45, existing, now));
        // 45-min Brow Architecture at 09:30 runs 09:30-10:15 (overlaps 10:00-10:15)
        Assert.False(svc.IsSlotAvailable(futureDate, 9 * 60 + 30, 45, existing, now));
    }

    [Fact]
    public void PastDatesAndCurrentPastSlots_AreUnavailable()
    {
        var svc = CreateService();
        var now = new DateTime(2027, 3, 15, 11, 20, 0);

        var pastDay = svc.BuildDayAvailability("2027-03-14", 1, 90, Array.Empty<BusyInterval>(), now);
        Assert.Equal(0, pastDay.AvailableCount);

        var today = svc.BuildDayAvailability("2027-03-15", 1, 90, Array.Empty<BusyInterval>(), now);
        Assert.DoesNotContain("11:00", today.AvailableTimes);
        Assert.DoesNotContain("11:30", today.AvailableTimes); // within 15 min buffer
        Assert.Contains("12:00", today.AvailableTimes);
    }

    [Fact]
    public void MonthAvailability_AccuratelyMarksFullAndAvailableDays()
    {
        var svc = CreateService();
        var now = new DateTime(2027, 3, 1, 9, 0, 0);
        // Block entire day 2027-03-10 from 08:00 to 20:00
        var map = new Dictionary<string, List<BusyInterval>>
        {
            ["2027-03-10"] = new() { new BusyInterval(8 * 60, 20 * 60) }
        };

        var month = svc.BuildMonthAvailability(2027, 3, 1, 90, map, now);
        Assert.Equal("full", month.Days["2027-03-10"].Status);
        Assert.Equal(0, month.Days["2027-03-10"].AvailableCount);
        Assert.Equal("available", month.Days["2027-03-11"].Status);
        Assert.True(month.Days["2027-03-11"].AvailableCount > 10);
    }

    [Fact]
    public void AuthService_HashesPasswordAndIssuesJwt()
    {
        var hash = AuthService.HashPassword("SecretAtelier#2026");
        Assert.True(AuthService.VerifyPassword("SecretAtelier#2026", hash));
        Assert.False(AuthService.VerifyPassword("WrongPassword", hash));

        var auth = new AuthService(new JwtOptions
        {
            SecretKey = "TEST_SECRET_KEY_THAT_IS_AT_LEAST_32_BYTES_LONG_123456"
        });
        var login = auth.GenerateToken(new AdminUserEntity
        {
            Id = 1,
            Username = "admin",
            Role = "Admin"
        });
        Assert.False(string.IsNullOrWhiteSpace(login.Token));
        Assert.Equal("admin", login.Username);
    }
}

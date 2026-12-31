using Atelier.Api.Models;

namespace Atelier.Api.Services;

public record BusyInterval(int StartMinute, int EndMinute);

public class AvailabilityService
{
    private readonly ScheduleOptions _options;

    public AvailabilityService(ScheduleOptions options)
    {
        _options = options;
    }

    public static int ParseTimeToMinutes(string timeHm)
    {
        var parts = timeHm.Split(':');
        if (parts.Length != 2
            || !int.TryParse(parts[0], out var h)
            || !int.TryParse(parts[1], out var m)
            || h < 0 || h > 23 || m < 0 || m > 59)
        {
            throw new ArgumentException($"Invalid HH:mm time string: {timeHm}");
        }
        return h * 60 + m;
    }

    public static string FormatMinutesToTime(int totalMinutes)
    {
        var h = totalMinutes / 60;
        var m = totalMinutes % 60;
        return $"{h:D2}:{m:D2}";
    }

    /// <summary>Half-open interval overlap check: [aStart, aEnd) intersects [bStart, bEnd)</summary>
    public static bool Overlaps(int aStart, int aEnd, int bStart, int bEnd) =>
        aStart < bEnd && aEnd > bStart;

    public bool IsWithinWorkingHours(int startMinute, int durationMinutes) =>
        durationMinutes > 0
        && startMinute >= _options.WorkStartMinute
        && (startMinute + durationMinutes) <= _options.WorkEndMinute;

    public bool IsSlotAligned(int startMinute) =>
        (startMinute - _options.WorkStartMinute) % _options.SlotStepMinutes == 0;

    public bool IsSlotAvailable(
        string isoDate,
        int startMinute,
        int durationMinutes,
        IEnumerable<BusyInterval> activeBookings,
        DateTime localNow)
    {
        if (!IsWithinWorkingHours(startMinute, durationMinutes))
            return false;

        if (!DateOnly.TryParse(isoDate, out var targetDate))
            return false;

        var today = DateOnly.FromDateTime(localNow);
        if (targetDate < today)
            return false;

        if (targetDate == today)
        {
            var nowMinute = localNow.Hour * 60 + localNow.Minute;
            // Require at least 30 min buffer before an appointment today
            if (startMinute <= nowMinute + 15)
                return false;
        }

        var endMinute = startMinute + durationMinutes;
        return !activeBookings.Any(b => Overlaps(startMinute, endMinute, b.StartMinute, b.EndMinute));
    }

    public DayAvailabilityDto BuildDayAvailability(
        string isoDate,
        int serviceId,
        int durationMinutes,
        IEnumerable<BusyInterval> activeBookings,
        DateTime localNow)
    {
        var busyList = activeBookings.ToList();
        var slots = new List<SlotStatusDto>();
        var availableTimes = new List<string>();

        var today = DateOnly.FromDateTime(localNow);
        DateOnly.TryParse(isoDate, out var targetDate);
        var nowMinute = localNow.Hour * 60 + localNow.Minute;

        // Enumerate candidate start times from 08:00 up to latest start that ends <= 20:00
        for (var start = _options.WorkStartMinute;
             start + durationMinutes <= _options.WorkEndMinute;
             start += _options.SlotStepMinutes)
        {
            var end = start + durationMinutes;
            string reason;
            bool available;

            if (targetDate < today || (targetDate == today && start <= nowMinute + 15))
            {
                available = false;
                reason = "past";
            }
            else if (busyList.Any(b => Overlaps(start, end, b.StartMinute, b.EndMinute)))
            {
                available = false;
                reason = "booked";
            }
            else
            {
                available = true;
                reason = "available";
                availableTimes.Add(FormatMinutesToTime(start));
            }

            slots.Add(new SlotStatusDto(
                FormatMinutesToTime(start),
                FormatMinutesToTime(end),
                available,
                reason
            ));
        }

        return new DayAvailabilityDto(
            isoDate,
            serviceId,
            durationMinutes,
            FormatMinutesToTime(_options.WorkStartMinute),
            FormatMinutesToTime(_options.WorkEndMinute),
            availableTimes.Count,
            slots,
            availableTimes
        );
    }

    public MonthAvailabilityDto BuildMonthAvailability(
        int year,
        int month,
        int serviceId,
        int durationMinutes,
        Dictionary<string, List<BusyInterval>> bookingsByDate,
        DateTime localNow)
    {
        var daysInMonth = DateTime.DaysInMonth(year, month);
        var today = DateOnly.FromDateTime(localNow);
        var result = new Dictionary<string, MonthDaySummaryDto>();

        for (var d = 1; d <= daysInMonth; d++)
        {
            var date = new DateOnly(year, month, d);
            var iso = date.ToString("yyyy-MM-dd");

            if (date < today)
            {
                result[iso] = new MonthDaySummaryDto(0, "past");
                continue;
            }

            var busy = bookingsByDate.TryGetValue(iso, out var list)
                ? list
                : new List<BusyInterval>();

            var day = BuildDayAvailability(iso, serviceId, durationMinutes, busy, localNow);
            var status = day.AvailableCount == 0
                ? "full"
                : day.AvailableCount <= 4
                    ? "few"
                    : "available";

            result[iso] = new MonthDaySummaryDto(day.AvailableCount, status);
        }

        return new MonthAvailabilityDto(year, month, serviceId, durationMinutes, result);
    }
}

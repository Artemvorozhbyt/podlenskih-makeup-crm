namespace Atelier.Api.Services;

public class ScheduleOptions
{
    public const string SectionName = "Schedule";

    /// <summary>Studio opens at 08:00 (hour 8)</summary>
    public int WorkStartHour { get; set; } = 8;

    /// <summary>Studio closes at 20:00 (hour 20)</summary>
    public int WorkEndHour { get; set; } = 20;

    /// <summary>Granularity of selectable start slots in minutes</summary>
    public int SlotStepMinutes { get; set; } = 30;

    /// <summary>Standard appointment duration enforced as default (1h 30m = 90 min)</summary>
    public int DefaultDurationMinutes { get; set; } = 90;

    /// <summary>IANA / Windows timezone id for Poland (Katowice)</summary>
    public string TimeZoneId { get; set; } = "Central European Standard Time";

    public int WorkStartMinute => WorkStartHour * 60;
    public int WorkEndMinute => WorkEndHour * 60;

    public DateTime GetLocalNow()
    {
        try
        {
            var tz = TimeZoneInfo.FindSystemTimeZoneById(TimeZoneId);
            return TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, tz);
        }
        catch
        {
            try
            {
                var tz = TimeZoneInfo.FindSystemTimeZoneById("Europe/Warsaw");
                return TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, tz);
            }
            catch
            {
                return DateTime.Now;
            }
        }
    }
}

public class JwtOptions
{
    public const string SectionName = "Jwt";

    public string Issuer { get; set; } = "PodlenskihCrmApi";
    public string Audience { get; set; } = "PodlenskihCrmClient";
    public string SecretKey { get; set; } = string.Empty;
    public int ExpiryHours { get; set; } = 24;
}

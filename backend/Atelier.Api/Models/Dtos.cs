using System.ComponentModel.DataAnnotations;

namespace Atelier.Api.Models;

public record LocalizedTextDto(string Ua, string Pl, string En);
public record LocalizedListDto(string[] Ua, string[] Pl, string[] En);

public record ServiceDto(
    int Id,
    string Category,
    int DurationMin,
    int PricePln,
    bool Featured,
    LocalizedTextDto Title,
    LocalizedTextDto Subtitle,
    LocalizedTextDto Description,
    LocalizedListDto Includes
);

public record SlotStatusDto(
    string Time,
    string EndTime,
    bool Available,
    string Reason
);

public record DayAvailabilityDto(
    string Date,
    int ServiceId,
    int DurationMinutes,
    string WorkStart,
    string WorkEnd,
    int AvailableCount,
    List<SlotStatusDto> Slots,
    List<string> AvailableTimes
);

public record MonthDaySummaryDto(
    int AvailableCount,
    string Status
);

public record MonthAvailabilityDto(
    int Year,
    int Month,
    int ServiceId,
    int DurationMinutes,
    Dictionary<string, MonthDaySummaryDto> Days
);

public class CreateBookingRequest
{
    [Required]
    public int ServiceId { get; set; }

    [Required, RegularExpression(@"^\d{4}-\d{2}-\d{2}$")]
    public string Date { get; set; } = string.Empty;

    [Required, RegularExpression(@"^([01]\d|2[0-3]):[0-5]\d$")]
    public string Time { get; set; } = string.Empty;

    [Required, MinLength(2), MaxLength(120)]
    public string Name { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(160)]
    public string Email { get; set; } = string.Empty;

    [Required, MinLength(7), MaxLength(40)]
    public string Phone { get; set; } = string.Empty;

    [MaxLength(600)]
    public string? Notes { get; set; }
}

public record BookingResponseDto(
    int Id,
    string Code,
    int ServiceId,
    int? ClientId,
    LocalizedTextDto ServiceTitle,
    string Date,
    string Time,
    string EndTime,
    int DurationMin,
    int TotalPricePln,
    string Name,
    string Email,
    string Phone,
    string? Notes,
    string Status,
    DateTime CreatedAtUtc,
    DateTime? UpdatedAtUtc
);

public class UpdateBookingStatusRequest
{
    [Required]
    public string Status { get; set; } = "Confirmed";
}

public class UpdateBookingRequest
{
    public string? Date { get; set; }
    public string? Time { get; set; }
    [MaxLength(600)]
    public string? Notes { get; set; }
    public string? Status { get; set; }
    public int? ServiceId { get; set; }
}

public record ReviewDto(
    int Id,
    string Name,
    int Rating,
    string Text,
    LocalizedTextDto ServiceTag,
    string Date,
    bool IsApproved
);

public record ReviewsSummaryDto(
    double AverageRating,
    int TotalCount,
    List<ReviewDto> Reviews
);

public class CreateReviewRequest
{
    [Required, MinLength(2), MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Range(1, 5)]
    public int Rating { get; set; } = 5;

    [Required, MinLength(5), MaxLength(1000)]
    public string Text { get; set; } = string.Empty;

    public string? ServiceTag { get; set; }
}

public class UpdateReviewRequest
{
    [Required, MinLength(2), MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Range(1, 5)]
    public int Rating { get; set; } = 5;

    [Required, MinLength(2), MaxLength(1000)]
    public string Text { get; set; } = string.Empty;

    [MaxLength(80)]
    public string? ServiceTagUa { get; set; }
    [MaxLength(80)]
    public string? ServiceTagPl { get; set; }
    [MaxLength(80)]
    public string? ServiceTagEn { get; set; }

    public bool IsApproved { get; set; } = true;
}

public record ClientNoteDto(
    int Id,
    int ClientId,
    string AuthorUsername,
    string Content,
    DateTime CreatedAtUtc,
    DateTime? UpdatedAtUtc
);

public class UpsertClientNoteRequest
{
    [Required, MinLength(1), MaxLength(1500)]
    public string Content { get; set; } = string.Empty;
}

public record ClientSummaryDto(
    int Id,
    string FullName,
    string Phone,
    string Email,
    string? SkinType,
    string? Allergies,
    string? Preferences,
    string? Tags,
    string Source,
    int TotalVisits,
    int CompletedVisits,
    int CancelledVisits,
    int TotalSpentPln,
    int NotesCount,
    string? LastVisitDate,
    string? NextVisitDate,
    DateTime CreatedAtUtc
);

public record ClientDetailDto(
    int Id,
    string FullName,
    string Phone,
    string Email,
    string? SkinType,
    string? Allergies,
    string? Preferences,
    string? Tags,
    string Source,
    int TotalVisits,
    int CompletedVisits,
    int CancelledVisits,
    int TotalSpentPln,
    string? LastVisitDate,
    string? NextVisitDate,
    DateTime CreatedAtUtc,
    DateTime? UpdatedAtUtc,
    List<BookingResponseDto> Bookings,
    List<ClientNoteDto> Notes
);

public class UpsertClientRequest
{
    [Required, MinLength(2), MaxLength(120)]
    public string FullName { get; set; } = string.Empty;

    [Required, MinLength(6), MaxLength(40)]
    public string Phone { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(160)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(80)]
    public string? SkinType { get; set; }

    [MaxLength(400)]
    public string? Allergies { get; set; }

    [MaxLength(800)]
    public string? Preferences { get; set; }

    [MaxLength(200)]
    public string? Tags { get; set; }

    [MaxLength(80)]
    public string? Source { get; set; }
}

public record ServiceStatsDto(
    int ServiceId,
    LocalizedTextDto Title,
    int BookingsCount,
    int RevenuePln
);

public record CrmOverviewDto(
    int TotalClients,
    int RepeatClients,
    int TotalBookings,
    int UpcomingBookings,
    int CompletedBookings,
    int CancelledBookings,
    int RevenueCompletedPln,
    int RevenueExpectedPln,
    int TotalReviews,
    int PendingReviews,
    double AverageRating,
    List<ServiceStatsDto> TopServices,
    List<BookingResponseDto> UpcomingList
);

public class LoginRequest
{
    [Required]
    public string Username { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;
}

public record LoginResponseDto(
    string Token,
    string Username,
    string Role,
    DateTime ExpiresAtUtc
);

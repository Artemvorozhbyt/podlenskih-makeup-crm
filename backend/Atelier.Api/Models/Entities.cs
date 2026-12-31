using System.ComponentModel.DataAnnotations;

namespace Atelier.Api.Models;

public enum BookingStatus
{
    Confirmed = 0,
    Cancelled = 1,
    Completed = 2
}

public class ServiceEntity
{
    public int Id { get; set; }

    [Required, MaxLength(40)]
    public string Category { get; set; } = "evening";

    public int DurationMinutes { get; set; } = 90;

    public int PricePln { get; set; }

    public bool IsFeatured { get; set; }

    public bool IsActive { get; set; } = true;

    public int DisplayOrder { get; set; }

    [Required, MaxLength(120)]
    public string TitleUa { get; set; } = string.Empty;
    [Required, MaxLength(120)]
    public string TitlePl { get; set; } = string.Empty;
    [Required, MaxLength(120)]
    public string TitleEn { get; set; } = string.Empty;

    [MaxLength(200)]
    public string SubtitleUa { get; set; } = string.Empty;
    [MaxLength(200)]
    public string SubtitlePl { get; set; } = string.Empty;
    [MaxLength(200)]
    public string SubtitleEn { get; set; } = string.Empty;

    [MaxLength(800)]
    public string DescriptionUa { get; set; } = string.Empty;
    [MaxLength(800)]
    public string DescriptionPl { get; set; } = string.Empty;
    [MaxLength(800)]
    public string DescriptionEn { get; set; } = string.Empty;

    public string IncludesJsonUa { get; set; } = "[]";
    public string IncludesJsonPl { get; set; } = "[]";
    public string IncludesJsonEn { get; set; } = "[]";

    public ICollection<BookingEntity> Bookings { get; set; } = new List<BookingEntity>();
}

public class ClientEntity
{
    public int Id { get; set; }

    [Required, MaxLength(120)]
    public string FullName { get; set; } = string.Empty;

    [Required, MaxLength(40)]
    public string Phone { get; set; } = string.Empty;

    [Required, MaxLength(32)]
    public string NormalizedPhone { get; set; } = string.Empty;

    [Required, MaxLength(160)]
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
    public string Source { get; set; } = "Онлайн-запис";

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAtUtc { get; set; }

    public ICollection<BookingEntity> Bookings { get; set; } = new List<BookingEntity>();
    public ICollection<ClientNoteEntity> Notes { get; set; } = new List<ClientNoteEntity>();
}

public class ClientNoteEntity
{
    public int Id { get; set; }

    public int ClientId { get; set; }
    public ClientEntity? Client { get; set; }

    [Required, MaxLength(60)]
    public string AuthorUsername { get; set; } = "ADMIN";

    [Required, MaxLength(1500)]
    public string Content { get; set; } = string.Empty;

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAtUtc { get; set; }
}

public class BookingEntity
{
    public int Id { get; set; }

    [Required, MaxLength(20)]
    public string ReferenceCode { get; set; } = string.Empty;

    public int ServiceId { get; set; }
    public ServiceEntity? Service { get; set; }

    public int? ClientId { get; set; }
    public ClientEntity? Client { get; set; }

    /// <summary>ISO date YYYY-MM-DD in local timezone (Europe/Warsaw)</summary>
    [Required, MaxLength(10)]
    public string Date { get; set; } = string.Empty;

    /// <summary>Minutes from midnight (e.g., 08:00 = 480, 10:30 = 630)</summary>
    public int StartMinute { get; set; }

    /// <summary>Exclusive end minute from midnight</summary>
    public int EndMinute { get; set; }

    public int DurationMinutes { get; set; } = 90;

    [Required, MaxLength(120)]
    public string ClientName { get; set; } = string.Empty;

    [Required, MaxLength(160)]
    public string ClientEmail { get; set; } = string.Empty;

    [Required, MaxLength(40)]
    public string ClientPhone { get; set; } = string.Empty;

    [MaxLength(600)]
    public string? Notes { get; set; }

    public BookingStatus Status { get; set; } = BookingStatus.Confirmed;

    public int TotalPricePln { get; set; }

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAtUtc { get; set; }
}

public class ReviewEntity
{
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string AuthorName { get; set; } = string.Empty;

    [Range(1, 5)]
    public int Rating { get; set; } = 5;

    [Required, MaxLength(1000)]
    public string Text { get; set; } = string.Empty;

    [MaxLength(80)]
    public string ServiceTagUa { get; set; } = "Клієнтка візажиста";
    [MaxLength(80)]
    public string ServiceTagPl { get; set; } = "Klientka wizażystki";
    [MaxLength(80)]
    public string ServiceTagEn { get; set; } = "Makeup Client";

    public bool IsApproved { get; set; } = true;

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAtUtc { get; set; }
}

public class AdminUserEntity
{
    public int Id { get; set; }

    [Required, MaxLength(60)]
    public string Username { get; set; } = string.Empty;

    [Required, MaxLength(200)]
    public string PasswordHash { get; set; } = string.Empty;

    [Required, MaxLength(40)]
    public string Role { get; set; } = "Admin";

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}

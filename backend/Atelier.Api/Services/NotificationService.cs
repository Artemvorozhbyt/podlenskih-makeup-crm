using System.Net;
using System.Net.Http.Json;
using System.Net.Mail;
using System.Text;
using Atelier.Api.Models;

namespace Atelier.Api.Services;

public class NotificationOptions
{
    public const string SectionName = "Notifications";
    public TelegramOptions Telegram { get; set; } = new();
    public EmailOptions Email { get; set; } = new();

    public bool IsTelegramConfigured =>
        !string.IsNullOrWhiteSpace(GetTelegramBotToken()) &&
        !string.IsNullOrWhiteSpace(GetTelegramChatId());

    public bool IsEmailConfigured =>
        !string.IsNullOrWhiteSpace(GetSmtpHost()) &&
        !string.IsNullOrWhiteSpace(GetEmailTo());

    public string? GetTelegramBotToken() =>
        FirstNonEmpty(Environment.GetEnvironmentVariable("TELEGRAM_BOT_TOKEN"), Telegram.BotToken);

    public string? GetTelegramChatId() =>
        FirstNonEmpty(Environment.GetEnvironmentVariable("TELEGRAM_CHAT_ID"), Telegram.ChatId);

    public string? GetSmtpHost() =>
        FirstNonEmpty(Environment.GetEnvironmentVariable("SMTP_HOST"), Email.SmtpHost);

    public int GetSmtpPort() =>
        int.TryParse(Environment.GetEnvironmentVariable("SMTP_PORT"), out var p) && p > 0 ? p : Email.SmtpPort;

    public string? GetSmtpUser() =>
        FirstNonEmpty(Environment.GetEnvironmentVariable("SMTP_USER"), Email.Username);

    public string? GetSmtpPassword() =>
        FirstNonEmpty(Environment.GetEnvironmentVariable("SMTP_PASSWORD"), Email.Password);

    public string? GetEmailFrom() =>
        FirstNonEmpty(Environment.GetEnvironmentVariable("SMTP_FROM"), Email.From, GetSmtpUser());

    public string? GetEmailTo() =>
        FirstNonEmpty(Environment.GetEnvironmentVariable("NOTIFICATION_EMAIL_TO"), Email.To);

    private static string? FirstNonEmpty(params string?[] values) =>
        values.FirstOrDefault(v => !string.IsNullOrWhiteSpace(v))?.Trim();
}

public class TelegramOptions
{
    public string? BotToken { get; set; }
    public string? ChatId { get; set; }
}

public class EmailOptions
{
    public string? SmtpHost { get; set; }
    public int SmtpPort { get; set; } = 587;
    public bool EnableSsl { get; set; } = true;
    public string? Username { get; set; }
    public string? Password { get; set; }
    public string? From { get; set; }
    public string? To { get; set; }
}

public interface INotificationService
{
    bool IsTelegramConfigured { get; }
    bool IsEmailConfigured { get; }
    void EnqueueNewBooking(BookingEntity booking, ServiceEntity service);
    void EnqueueBookingCancelled(BookingEntity booking);
}

public class NotificationService : INotificationService
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly NotificationOptions _options;
    private readonly ILogger<NotificationService> _logger;

    public NotificationService(
        IHttpClientFactory httpClientFactory,
        NotificationOptions options,
        ILogger<NotificationService> logger)
    {
        _httpClientFactory = httpClientFactory;
        _options = options;
        _logger = logger;
    }

    public bool IsTelegramConfigured => _options.IsTelegramConfigured;
    public bool IsEmailConfigured => _options.IsEmailConfigured;

    public void EnqueueNewBooking(BookingEntity booking, ServiceEntity service)
    {
        var startStr = AvailabilityService.FormatMinutesToTime(booking.StartMinute);
        var endStr = AvailabilityService.FormatMinutesToTime(booking.EndMinute);
        var digits = new string(booking.ClientPhone.Where(char.IsDigit).ToArray());
        var waLink = digits.Length >= 7 ? $"https://wa.me/{digits}" : null;

        var tgText = new StringBuilder();
        tgText.AppendLine("✨ <b>Новий запис — PODLENSKIH</b>");
        tgText.AppendLine($"Код: <code>{WebUtility.HtmlEncode(booking.ReferenceCode)}</code>");
        tgText.AppendLine($"Послуга: <b>{WebUtility.HtmlEncode(service.TitleUa)}</b> ({booking.DurationMinutes} хв · {booking.TotalPricePln} zł)");
        tgText.AppendLine($"Дата/час: <b>{booking.Date}, {startStr}–{endStr}</b>");
        tgText.AppendLine($"Клієнтка: {WebUtility.HtmlEncode(booking.ClientName)}");
        tgText.AppendLine($"Тел: {WebUtility.HtmlEncode(booking.ClientPhone)}");
        tgText.AppendLine($"Email: {WebUtility.HtmlEncode(booking.ClientEmail)}");
        if (!string.IsNullOrWhiteSpace(booking.Notes))
            tgText.AppendLine($"Коментар: <i>{WebUtility.HtmlEncode(booking.Notes)}</i>");
        if (waLink is not null)
            tgText.AppendLine($"\n💬 <a href=\"{waLink}\">Відповісти в WhatsApp</a>");

        var emailSubject = $"Новий запис {booking.ReferenceCode}: {service.TitleUa} ({booking.Date} {startStr})";
        var emailBody =
            $"Новий онлайн-запис у STUDIO048 (Mikołowska 9, Katowice)\n\n" +
            $"Код: {booking.ReferenceCode}\n" +
            $"Послуга: {service.TitleUa} ({booking.DurationMinutes} хв · {booking.TotalPricePln} zł)\n" +
            $"Дата і час: {booking.Date}, {startStr}–{endStr}\n" +
            $"Клієнтка: {booking.ClientName}\n" +
            $"Телефон: {booking.ClientPhone}\n" +
            $"Email: {booking.ClientEmail}\n" +
            (string.IsNullOrWhiteSpace(booking.Notes) ? "" : $"Коментар: {booking.Notes}\n") +
            (waLink is null ? "" : $"\nWhatsApp: {waLink}\n");

        DispatchBackground(tgText.ToString(), emailSubject, emailBody, booking.ReferenceCode);
    }

    public void EnqueueBookingCancelled(BookingEntity booking)
    {
        var startStr = AvailabilityService.FormatMinutesToTime(booking.StartMinute);
        var endStr = AvailabilityService.FormatMinutesToTime(booking.EndMinute);

        var tgText =
            $"⚠️ <b>Скасовано запис — PODLENSKIH</b>\n" +
            $"Код: <code>{WebUtility.HtmlEncode(booking.ReferenceCode)}</code>\n" +
            $"Дата/час: {booking.Date}, {startStr}–{endStr}\n" +
            $"Клієнтка: {WebUtility.HtmlEncode(booking.ClientName)} ({WebUtility.HtmlEncode(booking.ClientPhone)})\n" +
            $"Слот знову відкритий на сайті.";

        var emailSubject = $"Скасовано запис {booking.ReferenceCode} ({booking.Date} {startStr})";
        var emailBody =
            $"Клієнтка скасувала запис {booking.ReferenceCode}\n" +
            $"Дата і час: {booking.Date}, {startStr}–{endStr}\n" +
            $"Клієнтка: {booking.ClientName}\n" +
            $"Телефон: {booking.ClientPhone}\n\n" +
            $"Час автоматично знову доступний для бронювання.";

        DispatchBackground(tgText, emailSubject, emailBody, booking.ReferenceCode);
    }

    private void DispatchBackground(string tgHtml, string emailSubject, string emailBody, string refCode)
    {
        if (!IsTelegramConfigured && !IsEmailConfigured)
        {
            _logger.LogInformation("Notification skipped for {Code}: Telegram/SMTP env vars not configured yet.", refCode);
            return;
        }

        _ = Task.Run(async () =>
        {
            if (IsTelegramConfigured)
            {
                try
                {
                    await SendTelegramAsync(tgHtml);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "Failed to send Telegram notification for {Code}", refCode);
                }
            }

            if (IsEmailConfigured)
            {
                try
                {
                    await SendEmailAsync(emailSubject, emailBody);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "Failed to send Email notification for {Code}", refCode);
                }
            }
        });
    }

    private async Task SendTelegramAsync(string htmlMessage)
    {
        var token = _options.GetTelegramBotToken()!;
        var chatId = _options.GetTelegramChatId()!;
        var client = _httpClientFactory.CreateClient("Telegram");
        var url = $"https://api.telegram.org/bot{token}/sendMessage";

        using var resp = await client.PostAsJsonAsync(url, new
        {
            chat_id = chatId,
            text = htmlMessage,
            parse_mode = "HTML",
            disable_web_page_preview = true
        });

        if (!resp.IsSuccessStatusCode)
        {
            var errBody = await resp.Content.ReadAsStringAsync();
            _logger.LogWarning("Telegram API returned {Status}: {Body}", resp.StatusCode, errBody);
        }
    }

    private async Task SendEmailAsync(string subject, string body)
    {
        var host = _options.GetSmtpHost()!;
        var port = _options.GetSmtpPort();
        var user = _options.GetSmtpUser();
        var pass = _options.GetSmtpPassword();
        var from = _options.GetEmailFrom() ?? "noreply@podlenskih.pl";
        var to = _options.GetEmailTo()!;

        using var mail = new MailMessage(from, to, subject, body);
        using var smtp = new SmtpClient(host, port)
        {
            EnableSsl = _options.Email.EnableSsl
        };
        if (!string.IsNullOrWhiteSpace(user) && !string.IsNullOrWhiteSpace(pass))
            smtp.Credentials = new NetworkCredential(user, pass);

        await smtp.SendMailAsync(mail);
    }
}

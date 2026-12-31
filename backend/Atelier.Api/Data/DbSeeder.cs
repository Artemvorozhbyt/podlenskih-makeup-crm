using System.Text.Json;
using Atelier.Api.Models;
using Atelier.Api.Services;
using Microsoft.EntityFrameworkCore;

namespace Atelier.Api.Data;

public static class DbSeeder
{
    public static string NormalizePhone(string phone) =>
        new string(phone.Where(char.IsDigit).ToArray());

    public static async Task SeedAsync(AtelierDbContext db, IConfiguration configuration, IHostEnvironment env, ILogger logger)
    {
        await db.Database.MigrateAsync();

        var canonicalServices = new List<ServiceEntity>
        {
            new()
            {
                Category = "day",
                DurationMinutes = 60,
                PricePln = 180,
                IsFeatured = false,
                IsActive = true,
                DisplayOrder = 1,
                TitleUa = "Макіяж денний",
                TitlePl = "Makijaż dzienny",
                TitleEn = "Day Makeup",
                SubtitleUa = "Свіжий, природний образ на щодень або ділову зустріч",
                SubtitlePl = "Świeży, naturalny makijaż na co dzień lub spotkanie biznesowe",
                SubtitleEn = "Fresh, natural look for daytime events or meetings",
                DescriptionUa = "Легкий тон без перевантаження, м’яка корекція рис, доглянуті брови та делікатні відтінки, що виглядають природно при денному світлі.",
                DescriptionPl = "Lekka, oddychająca cera, miękkie modelowanie twarzy, ułożone brwi i naturalne odcienie idealne do światła dziennego.",
                DescriptionEn = "Lightweight complexion, soft sculpting, groomed brows, and understated tones designed for natural daylight.",
                IncludesJsonUa = JsonSerializer.Serialize(new[] { "Підготовка та зволоження шкіри", "Індивідуальний підбір тону", "Природна фіксація на весь день" }),
                IncludesJsonPl = JsonSerializer.Serialize(new[] { "Przygotowanie i nawilżenie cery", "Indywidualny dobór podkładu", "Naturalne utrwalenie na cały dzień" }),
                IncludesJsonEn = JsonSerializer.Serialize(new[] { "Hydrating skin prep", "Custom undertone matching", "Lightweight all-day setting" }),
            },
            new()
            {
                Category = "classic",
                DurationMinutes = 90,
                PricePln = 200,
                IsFeatured = false,
                IsActive = true,
                DisplayOrder = 2,
                TitleUa = "Макіяж класичний — Red Lips & Eyeliner",
                TitlePl = "Makijaż klasyczny — Red Lips & Eyeliner",
                TitleEn = "Classic Makeup — Red Lips & Eyeliner",
                SubtitleUa = "Вічна класика: чітка стрілка та бездоганні червоні губи",
                SubtitlePl = "Ponadczasowa klasyka: precyzyjna kreska i czerwone usta",
                SubtitleEn = "Timeless elegance: crisp eyeliner and sculpted red lips",
                DescriptionUa = "Чистий оксамитовий тон, геометрично вивірена стрілка під форму ока та стійкий червоний відтінок, підібраний саме до вашого підтону.",
                DescriptionPl = "Czysta satynowa cera, idealnie wyprofilowana kreska oraz trwała czerwień dobrana dokładnie do Twojej urody.",
                DescriptionEn = "Clean satin complexion, eye-flattering precision liner, and long-wear red lips matched to your undertone.",
                IncludesJsonUa = JsonSerializer.Serialize(new[] { "Підготовка шкіри та губ", "Підбір ідеального відтінку червоного", "Пучкові вії за бажанням" }),
                IncludesJsonPl = JsonSerializer.Serialize(new[] { "Przygotowanie cery i ust", "Dobór idealnego odcienia czerwieni", "Kępki rzęs w cenie" }),
                IncludesJsonEn = JsonSerializer.Serialize(new[] { "Skin and lip prep", "Tailored red shade selection", "Optional lash clusters included" }),
            },
            new()
            {
                Category = "evening",
                DurationMinutes = 90,
                PricePln = 210,
                IsFeatured = true,
                IsActive = true,
                DisplayOrder = 3,
                TitleUa = "Макіяж вечірній / на подію",
                TitlePl = "Makijaż wieczorowy / okolicznościowy",
                TitleEn = "Evening / Occasion Makeup",
                SubtitleUa = "Для святкувань, вечірок, бенкетів та особливих виходів",
                SubtitlePl = "Na przyjęcia, wesela, gale i wyjątkowe okazje",
                SubtitleEn = "For celebrations, parties, galas, and special occasions",
                DescriptionUa = "Виразний стійкий образ з продуманим балансом акцентів: від теплого нюдового smoky до сяйва шампань і скульптурних вилиць.",
                DescriptionPl = "Wyrazisty, trwały makijaż z wyważonymi akcentami: od miękkiego smoky po rozświetlenie i piękne konturowanie.",
                DescriptionEn = "Long-wear statement makeup balancing refined eyes, sculpted cheekbones, and luminous skin.",
                IncludesJsonUa = JsonSerializer.Serialize(new[] { "Доглядова підготовка шкіри", "Пучкові вії під розріз очей", "Стійкість до 18 годин" }),
                IncludesJsonPl = JsonSerializer.Serialize(new[] { "Pielęgnacyjne przygotowanie cery", "Kępki rzęs dopasowane do oka", "Trwałość do 18 godzin" }),
                IncludesJsonEn = JsonSerializer.Serialize(new[] { "Targeted skin preparation", "Custom lash clusters", "Up to 18-hour wear" }),
            },
            new()
            {
                Category = "editorial",
                DurationMinutes = 90,
                PricePln = 210,
                IsFeatured = false,
                IsActive = true,
                DisplayOrder = 4,
                TitleUa = "Макіяж фотографічний / комерційний",
                TitlePl = "Makijaż fotograficzny / komercyjny",
                TitleEn = "Photographic / Commercial Makeup",
                SubtitleUa = "Для портретних фотосесій, лукбуків та кампейнів",
                SubtitlePl = "Do sesji zdjęciowych, lookbooków i kampanii",
                SubtitleEn = "For portrait sessions, lookbooks, and brand campaigns",
                DescriptionUa = "Макіяж, розрахований на об’єктив і студійне світло: контроль блиску, точна світлотінь і бездоганна текстура шкіри в кадрі.",
                DescriptionPl = "Makijaż dopracowany pod aparat i światło studyjne: kontrola błysku, czysty światłocień i nienaganna cera na zdjęciach.",
                DescriptionEn = "Calibrated for cameras and studio lighting with controlled shine, clean dimension, and natural skin texture.",
                IncludesJsonUa = JsonSerializer.Serialize(new[] { "Адаптація під денне або студійне світло", "Фініш без білого відблиску від спалаху", "Опрацювання зони шиї та ключиць" }),
                IncludesJsonPl = JsonSerializer.Serialize(new[] { "Dopasowanie do światła dziennego lub studyjnego", "Wykończenie bez efektu flashback", "Wyrównanie kolorytu szyi i dekoltu" }),
                IncludesJsonEn = JsonSerializer.Serialize(new[] { "Daylight or flash calibration", "Flashback-free finish", "Neck & collarbone blending" }),
            },
            new()
            {
                Category = "bridal",
                DurationMinutes = 120,
                PricePln = 220,
                IsFeatured = true,
                IsActive = true,
                DisplayOrder = 5,
                TitleUa = "Макіяж весільний",
                TitlePl = "Makijaż ślubny",
                TitleEn = "Bridal Makeup",
                SubtitleUa = "Ніжний, стійкий образ нареченої на весь день",
                SubtitlePl = "Świetlisty, trwały makijaż panny młodej na cały dzień",
                SubtitleEn = "Luminous, tear-resistant bridal makeup for your wedding day",
                DescriptionUa = "Витончений весільний макіяж, що однаково красиво виглядає наживо, при природному освітленні та на весільних фото і відео.",
                DescriptionPl = "Elegancki makijaż ślubny, który wygląda pięknie na żywo, w świetle dziennym oraz na zdjęciach i filmie.",
                DescriptionEn = "Timeless bridal radiance designed to look effortless in person, in natural light, and across photo and video.",
                IncludesJsonUa = JsonSerializer.Serialize(new[] { "Глибока підготовка та зволоження шкіри", "Пучкові вії та водостійка фіксація", "Рекомендації для корекції протягом дня" }),
                IncludesJsonPl = JsonSerializer.Serialize(new[] { "Głębokie nawilżenie i przygotowanie cery", "Kępki rzęs i wodoodporne utrwalenie", "Wskazówki do poprawek w ciągu dnia" }),
                IncludesJsonEn = JsonSerializer.Serialize(new[] { "Deep hydrating skin prep", "Lash clusters & waterproof hold", "Touch-up guidance for the day" }),
            },
            new()
            {
                Category = "bridal",
                DurationMinutes = 90,
                PricePln = 200,
                IsFeatured = false,
                IsActive = true,
                DisplayOrder = 6,
                TitleUa = "Пробний весільний макіяж",
                TitlePl = "Makijaż próbny ślubny",
                TitleEn = "Bridal Trial Makeup",
                SubtitleUa = "Спокійне тестування відтінків, стійкості та деталей перед весіллям",
                SubtitlePl = "Test odcieni, trwałości i charakteru stylizacji przed ślubem",
                SubtitleEn = "Testing shades, finish, and longevity ahead of your wedding day",
                DescriptionUa = "Разом узгоджуємо палітру під сукню, букет і освітлення, перевіряємо поведінку косметики на вашій шкірі та фіксуємо фінальний план образу.",
                DescriptionPl = "Wspólnie dobieramy paletę do sukni i bukietu, testujemy trwałość produktów na Twojej cerze i zapisujemy finalny plan.",
                DescriptionEn = "Together we test shades to match your dress and lighting, check product wear on your skin, and finalize the look.",
                IncludesJsonUa = JsonSerializer.Serialize(new[] { "Консультація та підбір референсів", "Повне виконання обраного варіанта", "Фотофіксація відтінків до дня весілля" }),
                IncludesJsonPl = JsonSerializer.Serialize(new[] { "Konsultacja i analiza inspiracji", "Pełne wykonanie wybranej wersji", "Notatka produktów na dzień ślubu" }),
                IncludesJsonEn = JsonSerializer.Serialize(new[] { "Consultation & reference review", "Full application of your chosen look", "Product notes saved for wedding day" }),
            },
            new()
            {
                Category = "bridal",
                DurationMinutes = 120,
                PricePln = 350,
                IsFeatured = false,
                IsActive = true,
                DisplayOrder = 7,
                TitleUa = "Макіяж з виїздом — Катовіце та околиці",
                TitlePl = "Makijaż z dojazdem — Katowice i okolice",
                TitleEn = "On-Location Makeup — Katowice & Surroundings",
                SubtitleUa = "Виїзд візажиста додому, у готель або на локацію зйомки",
                SubtitlePl = "Dojazd wizażystki do domu, hotelu lub na miejsce sesji",
                SubtitleEn = "Makeup artist traveling to your home, hotel, or venue",
                DescriptionUa = "Комфортні збори без дороги до салону: привожу повний кейс косметики, професійне освітлення та все необхідне для ідеального результату на місці.",
                DescriptionPl = "Komfortowe przygotowania bez dojazdu do salonu: przywożę pełny kufer kosmetyków, oświetlenie i wszystkie niezbędne akcesoria.",
                DescriptionEn = "Calm getting-ready experience wherever you are — I arrive with my full kit, lighting, and everything needed on site.",
                IncludesJsonUa = JsonSerializer.Serialize(new[] { "Виїзд по Катовіце та околицях", "Повний професійний кейс і світло", "Індивідуальний образ із пучковими віями" }),
                IncludesJsonPl = JsonSerializer.Serialize(new[] { "Dojazd na terenie Katowic i okolic", "Pełny kufer i oświetlenie wizażowe", "Makijaż z kępkami rzęs w cenie" }),
                IncludesJsonEn = JsonSerializer.Serialize(new[] { "Travel within Katowice & surroundings", "Full pro kit & portable lighting", "Custom makeup with lash clusters" }),
            },
        };

        var existingServices = await db.Services.ToListAsync();
        foreach (var target in canonicalServices)
        {
            var existing = existingServices.FirstOrDefault(s => s.DisplayOrder == target.DisplayOrder);
            if (existing is null)
            {
                db.Services.Add(target);
            }
            else
            {
                existing.Category = target.Category;
                existing.DurationMinutes = target.DurationMinutes;
                existing.PricePln = target.PricePln;
                existing.IsFeatured = target.IsFeatured;
                existing.IsActive = true;
                existing.TitleUa = target.TitleUa;
                existing.TitlePl = target.TitlePl;
                existing.TitleEn = target.TitleEn;
                existing.SubtitleUa = target.SubtitleUa;
                existing.SubtitlePl = target.SubtitlePl;
                existing.SubtitleEn = target.SubtitleEn;
                existing.DescriptionUa = target.DescriptionUa;
                existing.DescriptionPl = target.DescriptionPl;
                existing.DescriptionEn = target.DescriptionEn;
                existing.IncludesJsonUa = target.IncludesJsonUa;
                existing.IncludesJsonPl = target.IncludesJsonPl;
                existing.IncludesJsonEn = target.IncludesJsonEn;
            }
        }
        await db.SaveChangesAsync();

        if (!await db.Reviews.AnyAsync())
        {
            db.Reviews.AddRange(
                new ReviewEntity
                {
                    AuthorName = "Софія Ковальчук",
                    Rating = 5,
                    Text = "Анна створювала мій весільний образ у Катовіце. Макіяж тримався бездоганно з ранку до пізньої ночі, при цьому шкіра виглядала абсолютно живою та свіжою. Дякую за спокійну атмосферу!",
                    ServiceTagUa = "Макіяж весільний",
                    ServiceTagPl = "Makijaż ślubny",
                    ServiceTagEn = "Bridal Makeup",
                    IsApproved = true,
                    CreatedAtUtc = new DateTime(2026, 11, 18, 12, 0, 0, DateTimeKind.Utc)
                },
                new ReviewEntity
                {
                    AuthorName = "Karolina Nowak",
                    Rating = 5,
                    Text = "Najpiękniejszy makijaż wieczorowy, jaki kiedykolwiek miałam. Anna idealnie dobrała odcień podkładu do mojej cery, a makijaż wytrzymał całą noc bez najmniejszych poprawek.",
                    ServiceTagUa = "Вечірній макіяж",
                    ServiceTagPl = "Makijaż okolicznościowy",
                    ServiceTagEn = "Evening Makeup",
                    IsApproved = true,
                    CreatedAtUtc = new DateTime(2026, 12, 2, 15, 30, 0, DateTimeKind.Utc)
                },
                new ReviewEntity
                {
                    AuthorName = "Victoria Bennett",
                    Rating = 5,
                    Text = "Booked a photo makeup session before a shoot in Katowice. Spotless hygiene, thoughtful skin prep, and natural finish that looked incredible straight out of camera.",
                    ServiceTagUa = "Фото-макіяж",
                    ServiceTagPl = "Makijaż fotograficzny",
                    ServiceTagEn = "Photo Makeup",
                    IsApproved = true,
                    CreatedAtUtc = new DateTime(2026, 12, 10, 17, 45, 0, DateTimeKind.Utc)
                }
            );
            await db.SaveChangesAsync();
            logger.LogInformation("Seeded initial client reviews");
        }

        // Backfill Client entities for any bookings created without ClientId
        var unlinkedBookings = await db.Bookings
            .Where(b => b.ClientId == null)
            .OrderBy(b => b.CreatedAtUtc)
            .ToListAsync();

        foreach (var b in unlinkedBookings)
        {
            var normPhone = NormalizePhone(b.ClientPhone);
            var email = b.ClientEmail.Trim().ToLowerInvariant();
            var client = await db.Clients.FirstOrDefaultAsync(c =>
                (normPhone.Length >= 7 && c.NormalizedPhone == normPhone) || c.Email == email);

            if (client is null)
            {
                client = new ClientEntity
                {
                    FullName = b.ClientName.Trim(),
                    Phone = b.ClientPhone.Trim(),
                    NormalizedPhone = normPhone,
                    Email = email,
                    Source = "Онлайн-запис",
                    CreatedAtUtc = b.CreatedAtUtc
                };
                db.Clients.Add(client);
                await db.SaveChangesAsync();
            }
            b.ClientId = client.Id;
        }
        if (unlinkedBookings.Count > 0)
            await db.SaveChangesAsync();

        // Ensure ADMIN account exists (PBKDF2 hashed in PostgreSQL).
        // Credentials MUST come from CRM_ADMIN_PASSWORD env var or gitignored appsettings.Development.json.
        var adminUsername = Environment.GetEnvironmentVariable("CRM_ADMIN_USERNAME")
                            ?? configuration["AdminSeed:Username"]
                            ?? "ADMIN";
        var adminPassword = Environment.GetEnvironmentVariable("CRM_ADMIN_PASSWORD")
                            ?? configuration["AdminSeed:Password"];

        var existingAdmin = await db.AdminUsers.FirstOrDefaultAsync(u =>
            u.Username.ToUpper() == adminUsername.ToUpper());

        if (string.IsNullOrWhiteSpace(adminPassword))
        {
            if (existingAdmin is null)
            {
                logger.LogWarning("CRM_ADMIN_PASSWORD is not set — no default admin account was created.");
            }
            return;
        }

        if (existingAdmin is null)
        {
            db.AdminUsers.Add(new AdminUserEntity
            {
                Username = adminUsername,
                PasswordHash = AuthService.HashPassword(adminPassword),
                Role = "Admin"
            });
            await db.SaveChangesAsync();
            logger.LogInformation("Seeded CRM admin account '{Username}'", adminUsername);
        }
        else if (!AuthService.VerifyPassword(adminPassword, existingAdmin.PasswordHash))
        {
            existingAdmin.Username = adminUsername;
            existingAdmin.PasswordHash = AuthService.HashPassword(adminPassword);
            await db.SaveChangesAsync();
            logger.LogInformation("Synchronized CRM admin credentials for '{Username}'", adminUsername);
        }
    }
}

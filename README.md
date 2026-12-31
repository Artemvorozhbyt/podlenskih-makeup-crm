# PODLENSKIH — Makeup Artist & Client CRM (Full-Stack Edition)

Full-stack booking platform and Client CRM for **Anna Podlenskih — Makeup Artist** at **STUDIO048 (Barbershop & Hair Studio)**, `Mikołowska 9, 40-067 Katowice, Poland`.

## Architecture

- **Frontend:** React 19 + TypeScript + Vite (Luxury Nude editorial design system) → hosted on **Netlify** (`netlify.toml`)
- **Backend:** **ASP.NET Core 9 Web API** (`backend/Atelier.Api`) with **Dockerfile** (`backend/Dockerfile`) ready for Cloud Run / Render / Fly.io / Railway / VPS
- **Database:** **PostgreSQL** via Entity Framework Core 9 (`Npgsql.EntityFrameworkCore.PostgreSQL`)
- **Notifications:** Automatic non-blocking **Telegram Bot** + **SMTP Email** alerts on every new booking and cancellation (`NotificationService.cs`)
- **Security:** Environment-based secrets (`CRM_JWT_SECRET`, `CRM_ADMIN_PASSWORD`, `POSTGRES_CONNECTION_STRING`), PBKDF2 password hashing, **ASP.NET Core Rate Limiting** (login: 5/min, booking: 10/min, reviews: 5/min, global: 120/min), HSTS/CSP-safe security headers, Swagger disabled by default in Production
- **Backups:** Automated PostgreSQL dump scripts with 14-day retention (`backend/scripts/backup-postgres.ps1` and `backend/scripts/backup-postgres.sh`)
- **Tests:** `xUnit` test project (`backend/Atelier.Tests`)

## Local Development

1. Configure `backend/Atelier.Api/appsettings.Development.json` (gitignored!) with your local PostgreSQL connection string, dev JWT key, and dev admin credentials.
2. Start backend:
   ```powershell
   $env:ASPNETCORE_ENVIRONMENT = "Development"
   dotnet run --project backend/Atelier.Api --urls http://localhost:5080
   ```
3. Start frontend:
   ```powershell
   npm install
   npm run dev
   ```
4. Run tests:
   ```powershell
   dotnet test PodlenskihAtelier.sln
   ```

## Production Environment Variables

See `.env.example` for all required variables (`VITE_API_URL`, `POSTGRES_CONNECTION_STRING`, `CRM_JWT_SECRET`, `CRM_ADMIN_PASSWORD`, `CORS_ALLOWED_ORIGINS`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `SMTP_*`).

## Schedule & Overlap Logic
- **Working Hours:** `08:00 — 20:00` daily (`Europe/Warsaw`).
- **Standard Slot Step:** `30 minutes`.
- **Duration-Aware Overlap Blocking:** `Day` (60 min / 180 zł), `Classic Red Lips & Eyeliner` (90 min / 200 zł), `Evening / Occasion` (90 min / 210 zł), `Photographic / Commercial` (90 min / 210 zł), `Bridal` (120 min / 220 zł), `Bridal Trial` (90 min / 200 zł), `On-Location` (120 min / 350 zł).

## PostgreSQL Backups
- **Windows:**
  ```powershell
  $env:PGPASSWORD = "<your_password>"
  .\backend\scripts\backup-postgres.ps1
  ```
- **Linux / cron (daily at 03:00):**
  ```bash
  0 3 * * * DATABASE_URL="..." /path/to/backend/scripts/backup-postgres.sh
  ```

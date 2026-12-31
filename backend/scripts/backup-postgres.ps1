# Automated PostgreSQL backup script for Windows (PODLENSKIH CRM)
# Usage:
#   $env:PGPASSWORD = "<your_postgres_password>"
#   .\backend\scripts\backup-postgres.ps1
# Schedule daily via Windows Task Scheduler (schtasks).

param(
    [string]$DbHost = "localhost",
    [int]$DbPort = 5432,
    [string]$DbName = "podlenskih_crm",
    [string]$DbUser = "postgres",
    [string]$BackupDir = (Join-Path $PSScriptRoot "..\..\backups"),
    [int]$RetentionDays = 14,
    [string]$PgDumpPath = "C:\Program Files\PostgreSQL\18\bin\pg_dump.exe"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $PgDumpPath)) {
    $found = Get-Command pg_dump -ErrorAction SilentlyContinue
    if ($found) {
        $PgDumpPath = $found.Source
    } else {
        throw "pg_dump not found at '$PgDumpPath' or in PATH."
    }
}

New-Item -ItemType Directory -Force -Path $BackupDir | Out-Null

$timestamp = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"
$outFile = Join-Path $BackupDir "${DbName}_${timestamp}.dump"

if (-not $env:PGPASSWORD) {
    throw "Set PGPASSWORD environment variable (or configure %APPDATA%\postgresql\pgpass.conf) before running backups."
}

& $PgDumpPath -h $DbHost -p $DbPort -U $DbUser -d $DbName -Fc -f $outFile
if ($LASTEXITCODE -ne 0) {
    throw "pg_dump exited with code $LASTEXITCODE"
}

$cutoff = (Get-Date).AddDays(-$RetentionDays)
Get-ChildItem -Path $BackupDir -Filter "${DbName}_*.dump" |
    Where-Object { $_.LastWriteTime -lt $cutoff } |
    Remove-Item -Force

$sizeKb = [Math]::Round((Get-Item $outFile).Length / 1KB, 1)
Write-Output "Backup created: $outFile ($sizeKb KB). Retention: $RetentionDays days."

#!/usr/bin/env bash
# Automated PostgreSQL backup script for Linux/Docker/VPS (PODLENSKIH CRM)
# Cron example (daily at 03:00):
#   0 3 * * * DATABASE_URL="..." /path/to/backup-postgres.sh

set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-./backups}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
mkdir -p "$BACKUP_DIR"

TIMESTAMP="$(date +%Y-%m-%d_%H-%M-%S)"
OUT_FILE="$BACKUP_DIR/podlenskih_crm_${TIMESTAMP}.dump"

pg_dump --format=custom --file="$OUT_FILE" "${DATABASE_URL:?Set DATABASE_URL}"

find "$BACKUP_DIR" -name "podlenskih_crm_*.dump" -type f -mtime +"$RETENTION_DAYS" -delete
echo "Backup created: $OUT_FILE"

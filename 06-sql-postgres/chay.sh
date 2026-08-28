#!/bin/bash
# Biên dịch và chạy bài học SQL
# Dùng: ./chay.sh 01           (chạy lesson.sql bài 01)
#       ./chay.sh 01 dapan     (chạy solution.sql bài 01)
# Yêu cầu: PostgreSQL đã cài và đang chạy (psql available in PATH)
set -e

BAI=$1
MODE=${2:-"bai"}
DB="learn_sql"
LESSON_DIR="lessons/bai${BAI}"

if [ -z "$BAI" ]; then
  echo "Dùng: ./chay.sh <số bài> [dapan]"
  echo "Ví dụ: ./chay.sh 01 | ./chay.sh 01 dapan"
  exit 1
fi

if ! command -v psql &>/dev/null; then
  echo "❌ PostgreSQL chưa được cài! Xem README.md để biết cách cài."
  echo "   Hoặc thực hành online tại: https://www.db-fiddle.com"
  exit 1
fi

# Tạo database nếu chưa có
psql -U "$(whoami)" -d postgres -tc "SELECT 1 FROM pg_database WHERE datname='${DB}'" \
  | grep -q 1 || psql -U "$(whoami)" -d postgres -c "CREATE DATABASE ${DB}" 2>/dev/null || true

SETUP_FILE="${LESSON_DIR}/setup.sql"
if [ -f "$SETUP_FILE" ]; then
  echo "⚙️  Chạy setup: ${SETUP_FILE}"
  psql -U "$(whoami)" -d "$DB" -q -f "$SETUP_FILE"
fi

if [ "$MODE" = "dapan" ]; then
  SQL_FILE="${LESSON_DIR}/solution.sql"
else
  SQL_FILE="${LESSON_DIR}/lesson.sql"
fi

echo "▶️  Chạy: ${SQL_FILE}"
echo ""
psql -U "$(whoami)" -d "$DB" -f "$SQL_FILE"

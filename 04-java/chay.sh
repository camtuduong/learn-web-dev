#!/bin/bash
# Biên dịch và chạy bài học Java
# Dùng: ./chay.sh 01           # chạy Bai.java của bài 01
#       ./chay.sh 01 dapan     # chạy Solution.java của bài 01
BAI=$1
MODE=${2:-"bai"}
LESSON="lessons/bai${BAI}"
HELPERS="helpers"
OUT="out/bai${BAI}"

if [ -z "$BAI" ]; then
  echo "Dùng: ./chay.sh <số bài> [dapan]"
  echo "Ví dụ: ./chay.sh 01 | ./chay.sh 01 dapan"
  exit 1
fi

if ! command -v javac &>/dev/null; then
  echo "❌ Java chưa được cài! Xem README.md để biết cách cài."
  exit 1
fi

mkdir -p "$OUT"

if [ "$MODE" = "dapan" ]; then
  FILE="${LESSON}/Solution.java"
  CLASS="Solution"
else
  FILE="${LESSON}/Bai.java"
  CLASS="Bai"
fi

echo "🔨 Biên dịch ${FILE}..."
javac -encoding UTF-8 -d "$OUT" "${HELPERS}/KiemTra.java" "$FILE"
COMPILE_EXIT=$?
if [ $COMPILE_EXIT -ne 0 ]; then
  echo "❌ Lỗi biên dịch. Đọc thông báo lỗi bên trên để sửa."
  exit $COMPILE_EXIT
fi

echo "▶️  Chạy ${CLASS}..."
echo ""
java -cp "$OUT" "$CLASS"

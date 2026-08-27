// ============================================================
// Bộ công cụ tự chấm điểm (mini test helper) - bản TypeScript
// ------------------------------------------------------------
// Giống hệt helpers/check.js ở chặng 1, nhưng được viết lại bằng TS
// với kiểu dữ liệu tường minh (generic <T>) — vừa để dùng, vừa để
// bạn thấy 1 ví dụ thực tế về generic trước khi học sâu ở Bài 07.
// ============================================================

let total = 0;
let passed = 0;

function isEqual(a: unknown, b: unknown): boolean {
  if (
    typeof a === "number" &&
    typeof b === "number" &&
    Number.isNaN(a) &&
    Number.isNaN(b)
  ) {
    return true;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => isEqual(item, b[i]));
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const aKeys = Object.keys(a as object);
    const bKeys = Object.keys(b as object);
    if (aKeys.length !== bKeys.length) return false;
    return aKeys.every((key) =>
      isEqual(
        (a as Record<string, unknown>)[key],
        (b as Record<string, unknown>)[key],
      ),
    );
  }
  return a === b;
}

/** So sánh giá trị thực tế `actual` với giá trị mong đợi `expected`, in kết quả ra console. */
export function check<T>(description: string, actual: T, expected: T): boolean {
  total += 1;
  const ok = isEqual(actual, expected);
  if (ok) {
    passed += 1;
    console.log(`  ✅ ${description}`);
  } else {
    console.log(`  ❌ ${description}`);
    console.log(`     Mong đợi : ${JSON.stringify(expected)}`);
    console.log(`     Nhận được: ${JSON.stringify(actual)}`);
  }
  return ok;
}

/** In tổng kết số bài đúng/sai rồi reset bộ đếm cho lần chạy sau. */
export function summary(): void {
  console.log("\n" + "=".repeat(48));
  if (total === 0) {
    console.log("⚠️  Chưa có bài kiểm tra nào được chạy.");
  } else if (passed === total) {
    console.log(`🎉 Xuất sắc! Hoàn thành ${passed}/${total} bài tập!`);
  } else {
    console.log(`📊 Kết quả: ${passed}/${total} bài tập đúng.`);
    console.log(
      "👉 Sửa lại các phần còn ❌ ở trên (tìm chữ TODO) rồi chạy lại nhé.",
    );
  }
  console.log("=".repeat(48) + "\n");
  total = 0;
  passed = 0;
}

// ============================================================
// Bộ công cụ tự chấm điểm (mini test helper)
// ------------------------------------------------------------
// Vì sao cần file này?
//   Khi học JS, ta chưa vội học các framework test (Jest/Vitest).
//   Nhưng vẫn cần một cách để biết "code mình viết đúng hay sai"
//   ngay lập tức, không cần chờ giáo viên chấm. `check()` làm đúng
//   việc đó: so sánh giá trị bạn tính ra với đáp án mong đợi, in ra
//   ✅/❌. `summary()` tổng kết lại số bài đúng/sai ở cuối file.
// ============================================================

let total = 0;
let passed = 0;

function isEqual(a, b) {
  if (Number.isNaN(a) && Number.isNaN(b)) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => isEqual(item, b[i]));
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) return false;
    return aKeys.every((key) => isEqual(a[key], b[key]));
  }
  return a === b;
}

/**
 * So sánh giá trị thực tế với giá trị mong đợi, in kết quả ra console.
 * @param {string} description - mô tả ngắn của bài tập
 * @param {*} actual - giá trị bạn tính ra
 * @param {*} expected - giá trị đúng mong đợi
 */
export function check(description, actual, expected) {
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
export function summary() {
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

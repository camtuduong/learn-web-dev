// Bộ công cụ tự chấm điểm cho các bài học có thao tác DOM (chạy trong trình duyệt).
// ------------------------------------------------------------
// Giống hệt check.js/summary() ở các bài JS trước, nhưng in kết quả ra một
// danh sách NGAY TRÊN TRANG WEB (thay vì chỉ console) để dễ nhìn khi mở bằng
// trình duyệt. Cách dùng: gọi checkDom(elChuaKetQua, moTa, giaTriThuc, giaTriMongDoi)
// cho từng bài tập, rồi gọi summaryDom(elChuaKetQua) ở cuối.

let total = 0;
let passed = 0;

export function checkDom(containerEl, description, actual, expected) {
  total += 1;
  const ok = actual === expected;
  if (ok) passed += 1;

  const li = document.createElement("li");
  li.textContent = ok
    ? `✅ ${description}`
    : `❌ ${description} — mong đợi "${expected}", nhận được "${actual}"`;
  li.style.color = ok ? "seagreen" : "crimson";
  containerEl.appendChild(li);

  console.log(ok ? "✅" : "❌", description, { actual, expected });
  return ok;
}

export function summaryDom(containerEl) {
  const li = document.createElement("li");
  li.style.fontWeight = "bold";
  li.style.marginTop = "8px";
  li.textContent =
    passed === total
      ? `🎉 Hoàn thành ${passed}/${total} bài tập!`
      : `📊 Kết quả: ${passed}/${total} bài tập đúng. Sửa lại phần TODO còn ❌ rồi bấm lại nút Chấm điểm.`;
  containerEl.appendChild(li);
  total = 0;
  passed = 0;
}

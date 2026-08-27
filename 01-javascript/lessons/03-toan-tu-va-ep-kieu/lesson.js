// ============================================================
// Bài 03: Toán tử và ép kiểu (Operators & Type Coercion)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   JS là ngôn ngữ "kiểu động" (dynamic typing): một biến có thể
//   đổi kiểu bất cứ lúc nào, và khi bạn tính toán giữa 2 kiểu khác
//   nhau (vd: số + chuỗi), JS sẽ tự động "ép kiểu ngầm" (implicit
//   coercion) để ra kết quả — đôi khi không như bạn mong đợi!
//   Đây là nguồn gốc của rất nhiều bug và cả những câu đùa nổi
//   tiếng như `[] + [] === ""` hay `[] + {} === "[object Object]"`.
//   Hiểu rõ quy tắc ép kiểu giúp bạn viết code JS mà không bị bất ngờ.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) Toán tử số học: + - * / % (chia lấy dư) ** (luỹ thừa)
console.log(5 + 3); // 8
console.log(5 % 3); // 2 (dư của 5 chia 3)
console.log(2 ** 3); // 8 (2 mũ 3)

// (b) Toán tử so sánh: === / !== (so sánh CẢ giá trị lẫn kiểu dữ liệu)
//     và == / != (so sánh có ép kiểu ngầm trước khi so sánh - dễ gây bug)
console.log(5 === "5"); // false (khác kiểu: number vs string)
console.log(5 == "5"); // true (JS tự ép "5" thành 5 rồi mới so sánh)
// => Quy tắc vàng: LUÔN dùng === và !==, tránh dùng == và != để code dễ đoán hơn.

// (c) Toán tử logic: && (và) || (hoặc) ! (phủ định)
console.log(true && false); // false
console.log(true || false); // true

// (d) Ép kiểu ngầm (implicit coercion) - JS tự làm khi tính toán khác kiểu:
console.log("5" + 3); // "53"  (+ với string -> nối chuỗi)
console.log("5" - 3); // 2     (- luôn ép về number)
console.log(true + 1); // 2     (true được ép thành số 1)

// (e) Ép kiểu tường minh (explicit coercion) - bạn tự ép, rõ ràng, nên ưu tiên dùng:
console.log(Number("42")); // 42
console.log(String(42)); // "42"
console.log(Boolean(0)); // false
console.log(parseInt("42px", 10)); // 42 (đọc số ở đầu chuỗi, bỏ qua phần chữ)

// (f) Giá trị "falsy" (được coi là false khi ép sang boolean):
//     0, "", null, undefined, NaN, false  — TẤT CẢ giá trị còn lại đều là "truthy"
console.log(Boolean(0)); // false
console.log(Boolean("")); // false
console.log(Boolean("0")); // true! (chuỗi "0" không rỗng nên vẫn truthy)

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Tính tổng 2 số 15 và 27, gán vào biến `tong`
const tong = 0; // <-- sửa lại

// TODO 2: Nối chuỗi "5" với số 3 bằng toán tử + (kết quả phải là chuỗi "53")
const noiChuoi = ""; // <-- sửa lại, gợi ý: "5" + 3

// TODO 3: Dùng toán tử - giữa chuỗi "10" và số 4 (JS sẽ tự ép kiểu, kết quả là number 6)
const truSo = 0; // <-- sửa lại

// TODO 4: So sánh 10 === "10" bằng toán tử ===, gán kết quả vào `soSanhChatChe`
const soSanhChatChe = null; // <-- sửa lại (kết quả phải là false)

// TODO 5: So sánh 10 == "10" bằng toán tử ==, gán kết quả vào `soSanhLong`
const soSanhLong = null; // <-- sửa lại (kết quả phải là true)

// TODO 6: Viết hàm `laSoDuong` nhận 1 số, trả về true nếu số đó > 0
function laSoDuong(n) {
  // TODO: viết code ở đây
}

// TODO 7: Dùng Boolean() để ép các giá trị sau, gán vào biến tương ứng
const boolCuaChuoiRong = null; // <-- Boolean("") -> phải là false
const boolCuaChuoi0 = null; // <-- Boolean("0") -> phải là true (chuỗi "0" không rỗng!)

// TODO 8: Dùng parseInt để lấy số nguyên đầu tiên trong chuỗi "100kg"
const canNang = 0; // <-- sửa lại, gợi ý dùng parseInt("100kg", 10)

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 03: TOÁN TỬ VÀ ÉP KIỂU\n");

  check("tong = 15 + 27 = 42", tong, 42);
  check("noiChuoi = '5' + 3 = '53'", noiChuoi, "53");
  check("truSo = '10' - 4 = 6", truSo, 6);
  check("soSanhChatChe: 10 === '10' là false", soSanhChatChe, false);
  check("soSanhLong: 10 == '10' là true", soSanhLong, true);
  check("laSoDuong(5) trả về true", laSoDuong(5), true);
  check("laSoDuong(-5) trả về false", laSoDuong(-5), false);
  check("boolCuaChuoiRong = Boolean('') = false", boolCuaChuoiRong, false);
  check("boolCuaChuoi0 = Boolean('0') = true", boolCuaChuoi0, true);
  check("canNang = parseInt('100kg') = 100", canNang, 100);

  summary();
}

chayKiemTra();

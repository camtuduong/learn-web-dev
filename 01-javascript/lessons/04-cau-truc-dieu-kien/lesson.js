// ============================================================
// Bài 04: Cấu trúc điều kiện (Conditionals)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Chương trình máy tính không chỉ chạy tuần tự từ trên xuống —
//   nó cần "ra quyết định" tuỳ theo dữ liệu (vd: nếu điểm >= 5 thì
//   đậu, ngược lại thì rớt). Cú pháp `if/else` của JS được thừa
//   hưởng gần như y nguyên từ C/Java (Brendan Eich cố tình thiết
//   kế JS "trông giống Java" năm 1995 để lập trình viên C/Java
//   thấy quen thuộc, dù bản chất 2 ngôn ngữ rất khác nhau).
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) if / else if / else
function vanDuLaGi(tuoi) {
  if (tuoi < 6) {
    return "mầm non";
  } else if (tuoi < 11) {
    return "tiểu học";
  } else if (tuoi < 15) {
    return "trung học cơ sở";
  } else {
    return "trung học phổ thông trở lên";
  }
}
console.log(vanDuLaGi(10)); // "tiểu học"

// (b) switch...case — thích hợp khi so sánh 1 biến với NHIỀU giá trị cụ thể (số/chuỗi)
function tenThu(so) {
  switch (so) {
    case 1:
      return "Chủ Nhật";
    case 2:
      return "Thứ Hai";
    default:
      return "Không xác định";
  }
}
console.log(tenThu(2)); // "Thứ Hai"
// Lưu ý: mỗi case cần `return` hoặc `break`, nếu không code sẽ "rơi" (fall-through)
// xuống case tiếp theo — một lỗi rất hay gặp với người mới!

// (c) Toán tử ba ngôi (ternary) `dieuKien ? giaTriNeuDung : giaTriNeuSai`
// dùng khi chỉ cần chọn giữa 2 giá trị, giúp code ngắn gọn hơn if/else
const tuoi = 20;
const loaiVe = tuoi >= 18 ? "người lớn" : "trẻ em";
console.log(loaiVe); // "người lớn"

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết hàm `xepLoaiHocLuc(diem)` trả về:
//   "Giỏi" nếu diem >= 8, "Khá" nếu diem >= 6.5, "Trung bình" nếu diem >= 5,
//   ngược lại trả về "Yếu"
function xepLoaiHocLuc(diem) {
  // TODO: viết code if/else if/else ở đây
}

// TODO 2: Viết hàm `tenNgayTrongTuan(so)` dùng switch, nhận số 1-7, trả về:
//   1 -> "Thứ Hai", 2 -> "Thứ Ba", 3 -> "Thứ Tư", 4 -> "Thứ Năm",
//   5 -> "Thứ Sáu", 6 -> "Thứ Bảy", 7 -> "Chủ Nhật", số khác -> "Không hợp lệ"
function tenNgayTrongTuan(so) {
  // TODO: viết code switch ở đây, đừng quên `break` hoặc `return` mỗi case!
}

// TODO 3: Viết hàm `soChanHayLe(n)` dùng toán tử ba ngôi,
//   trả về "chẵn" nếu n chia hết cho 2, ngược lại trả về "lẻ"
function soChanHayLe(n) {
  // TODO: return n % 2 === 0 ? ... : ...
}

// TODO 4: Viết hàm `phanLoaiBMI(bmi)` trả về:
//   "Thiếu cân" nếu bmi < 18.5, "Bình thường" nếu bmi < 25,
//   "Thừa cân" nếu bmi < 30, ngược lại "Béo phì"
function phanLoaiBMI(bmi) {
  // TODO: viết code ở đây
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 04: CẤU TRÚC ĐIỀU KIỆN\n");

  check("xepLoaiHocLuc(9) là 'Giỏi'", xepLoaiHocLuc(9), "Giỏi");
  check("xepLoaiHocLuc(7) là 'Khá'", xepLoaiHocLuc(7), "Khá");
  check("xepLoaiHocLuc(5) là 'Trung bình'", xepLoaiHocLuc(5), "Trung bình");
  check("xepLoaiHocLuc(3) là 'Yếu'", xepLoaiHocLuc(3), "Yếu");

  check("tenNgayTrongTuan(1) là 'Thứ Hai'", tenNgayTrongTuan(1), "Thứ Hai");
  check("tenNgayTrongTuan(7) là 'Chủ Nhật'", tenNgayTrongTuan(7), "Chủ Nhật");
  check(
    "tenNgayTrongTuan(99) là 'Không hợp lệ'",
    tenNgayTrongTuan(99),
    "Không hợp lệ",
  );

  check("soChanHayLe(4) là 'chẵn'", soChanHayLe(4), "chẵn");
  check("soChanHayLe(7) là 'lẻ'", soChanHayLe(7), "lẻ");

  check("phanLoaiBMI(17) là 'Thiếu cân'", phanLoaiBMI(17), "Thiếu cân");
  check("phanLoaiBMI(22) là 'Bình thường'", phanLoaiBMI(22), "Bình thường");
  check("phanLoaiBMI(28) là 'Thừa cân'", phanLoaiBMI(28), "Thừa cân");
  check("phanLoaiBMI(32) là 'Béo phì'", phanLoaiBMI(32), "Béo phì");

  summary();
}

chayKiemTra();

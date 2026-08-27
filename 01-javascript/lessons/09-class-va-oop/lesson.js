// ============================================================
// Bài 09: Class và OOP (Object-Oriented Programming)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   JS nguyên bản (1995) không có `class` — nó dùng cơ chế
//   "prototype" (khá khó hiểu với người mới) để mô phỏng OOP.
//   Đến ES6 (2015), uỷ ban ECMAScript thêm từ khoá `class` như
//   một lớp "cú pháp đường" (syntactic sugar) giúp code OOP trông
//   quen thuộc hơn với người từng học Java/C#/Python — nhưng bên
//   dưới, JS vẫn dùng prototype như cũ. `class` giúp nhóm dữ liệu
//   (thuộc tính) và hành vi (phương thức) liên quan vào chung 1
//   "khuôn mẫu" để tạo ra nhiều đối tượng (instance) giống nhau.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) Khai báo class cơ bản: constructor() chạy khi tạo instance mới bằng `new`
class DongVat {
  constructor(ten) {
    this.ten = ten; // `this` trỏ tới instance đang được tạo
  }

  keu() {
    return `${this.ten} phát ra âm thanh.`;
  }
}
const con1 = new DongVat("Mèo");
console.log(con1.keu()); // "Mèo phát ra âm thanh."

// (b) Kế thừa (inheritance) bằng `extends` + gọi constructor cha bằng `super()`
class Cho extends DongVat {
  constructor(ten, giong) {
    super(ten); // BẮT BUỘC gọi super() trước khi dùng `this` trong class con
    this.giong = giong;
  }

  // Ghi đè (override) phương thức của lớp cha
  keu() {
    return `${this.ten} (giống ${this.giong}) sủa: Gâu gâu!`;
  }
}
const con2 = new Cho("Lu", "Poodle");
console.log(con2.keu()); // "Lu (giống Poodle) sủa: Gâu gâu!"
console.log(con2 instanceof DongVat); // true - Cho là 1 dạng của DongVat

// (c) Getter - cho phép truy cập 1 phương thức NHƯ THỂ nó là thuộc tính (không có ())
class HinhChuNhat {
  constructor(dai, rong) {
    this.dai = dai;
    this.rong = rong;
  }
  get dienTich() {
    return this.dai * this.rong;
  }
}
const hcn = new HinhChuNhat(4, 5);
console.log(hcn.dienTich); // 20 (gọi như thuộc tính, không phải hcn.dienTich())

// (d) static method - phương thức thuộc về CHÍNH class, không cần tạo instance
class MayTinh {
  static cong(a, b) {
    return a + b;
  }
}
console.log(MayTinh.cong(2, 3)); // 5 - gọi trực tiếp trên class, không cần `new`

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết class `TaiKhoan` có constructor nhận `chuTaiKhoan` và `soDu` (mặc định 0),
//   có phương thức napTien(soTien) cộng vào soDu và return soDu mới,
//   và phương thức rutTien(soTien): nếu soTien > soDu thì return "Số dư không đủ",
//   ngược lại trừ tiền và return soDu mới.
class TaiKhoan {
  constructor(chuTaiKhoan, soDu = 0) {
    // TODO: gán this.chuTaiKhoan và this.soDu
  }

  napTien(soTien) {
    // TODO: viết code ở đây
  }

  rutTien(soTien) {
    // TODO: viết code ở đây
  }
}

// TODO 2: Viết class `NhanVien` với constructor(ten, luongCoBan), có getter `luongThuong`
//   trả về luongCoBan * 1.2 (thưởng 20%)
class NhanVien {
  constructor(ten, luongCoBan) {
    // TODO: gán this.ten và this.luongCoBan
  }

  // TODO: viết getter luongThuong ở đây, dùng cú pháp `get luongThuong() { ... }`
}

// TODO 3: Viết class `NhanVienQuanLy` KẾ THỪA từ `NhanVien`, constructor nhận thêm
//   `soNguoiQuanLy`, và có phương thức moTa() trả về:
//   "<ten> quản lý <soNguoiQuanLy> người" (dùng this.ten kế thừa từ lớp cha)
class NhanVienQuanLy extends NhanVien {
  constructor(ten, luongCoBan, soNguoiQuanLy) {
    super(ten, luongCoBan); // bắt buộc gọi super() trước - giữ nguyên dòng này
    // TODO: gán this.soNguoiQuanLy = soNguoiQuanLy;
  }

  moTa() {
    // TODO: viết code ở đây
  }
}

// TODO 4: Viết class `ChuoiSo` có static method `tongMang(arr)` nhận 1 mảng số,
//   trả về tổng tất cả (không cần tạo instance để gọi hàm này)
class ChuoiSo {
  static tongMang(arr) {
    // TODO: viết code ở đây
  }
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 09: CLASS VÀ OOP\n");

  const tk = new TaiKhoan("An", 100);
  check("TaiKhoan khởi tạo đúng chủ tài khoản", tk.chuTaiKhoan, "An");
  check("napTien(50) trả về 150", tk.napTien(50), 150);
  check("rutTien(30) trả về 120", tk.rutTien(30), 120);
  check("rutTien(9999) báo không đủ tiền", tk.rutTien(9999), "Số dư không đủ");

  const nv = new NhanVien("Chi", 1000);
  check("luongThuong getter = 1200", nv.luongThuong, 1200);

  const qlNv = new NhanVienQuanLy("Bình", 2000, 5);
  check("NhanVienQuanLy kế thừa luongThuong", qlNv.luongThuong, 2400);
  check("NhanVienQuanLy.moTa()", qlNv.moTa(), "Bình quản lý 5 người");

  check("ChuoiSo.tongMang static method", ChuoiSo.tongMang([1, 2, 3, 4]), 10);

  summary();
}

chayKiemTra();

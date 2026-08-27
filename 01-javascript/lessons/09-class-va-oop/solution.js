// ĐÁP ÁN — Bài 09: Class và OOP (Object-Oriented Programming)
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

class TaiKhoan {
  constructor(chuTaiKhoan, soDu = 0) {
    this.chuTaiKhoan = chuTaiKhoan;
    this.soDu = soDu;
  }

  napTien(soTien) {
    this.soDu += soTien;
    return this.soDu;
  }

  rutTien(soTien) {
    if (soTien > this.soDu) {
      return "Số dư không đủ";
    }
    this.soDu -= soTien;
    return this.soDu;
  }
}

class NhanVien {
  constructor(ten, luongCoBan) {
    this.ten = ten;
    this.luongCoBan = luongCoBan;
  }

  get luongThuong() {
    return this.luongCoBan * 1.2;
  }
}

class NhanVienQuanLy extends NhanVien {
  constructor(ten, luongCoBan, soNguoiQuanLy) {
    super(ten, luongCoBan);
    this.soNguoiQuanLy = soNguoiQuanLy;
  }

  moTa() {
    return `${this.ten} quản lý ${this.soNguoiQuanLy} người`;
  }
}

class ChuoiSo {
  static tongMang(arr) {
    return arr.reduce((tong, so) => tong + so, 0);
  }
}

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 09: CLASS VÀ OOP\n");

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

// ĐÁP ÁN — Bài 06: Hàm và Closure (Functions & Closures)
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

const binhPhuong = (n) => n * n;

function gioiThieu(ten, tuoi = 18) {
  return `Tôi tên ${ten}, ${tuoi} tuổi.`;
}

function soLonNhat(...cacSo) {
  return Math.max(...cacSo);
}

function taoNguoiChao(loiChao) {
  return (ten) => `${loiChao}, ${ten}!`;
}

function taoNganHang(soDuBanDau) {
  let soDu = soDuBanDau;
  return {
    napTien(soTien) {
      soDu += soTien;
      return soDu;
    },
    kiemTraSoDu() {
      return soDu;
    },
  };
}

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 06: HÀM VÀ CLOSURE\n");

  check("binhPhuong(5) = 25", binhPhuong(5), 25);
  check("binhPhuong(-3) = 9", binhPhuong(-3), 9);

  check("gioiThieu('An', 20)", gioiThieu("An", 20), "Tôi tên An, 20 tuổi.");
  check(
    "gioiThieu('Bình') dùng tuổi mặc định 18",
    gioiThieu("Bình"),
    "Tôi tên Bình, 18 tuổi.",
  );

  check("soLonNhat(3, 7, 2, 9, 4) = 9", soLonNhat(3, 7, 2, 9, 4), 9);

  const chaoTiengViet = taoNguoiChao("Xin chào");
  check(
    "taoNguoiChao closure hoạt động",
    chaoTiengViet("Lan"),
    "Xin chào, Lan!",
  );

  const taiKhoan = taoNganHang(100);
  check("taoNganHang: nạp 50 -> số dư 150", taiKhoan.napTien(50), 150);
  check("taoNganHang: kiểm tra số dư sau khi nạp", taiKhoan.kiemTraSoDu(), 150);

  summary();
}

chayKiemTra();

// ĐÁP ÁN — Bài 04: Cấu trúc điều kiện (Conditionals)
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function xepLoaiHocLuc(diem) {
  if (diem >= 8) {
    return "Giỏi";
  } else if (diem >= 6.5) {
    return "Khá";
  } else if (diem >= 5) {
    return "Trung bình";
  } else {
    return "Yếu";
  }
}

function tenNgayTrongTuan(so) {
  switch (so) {
    case 1:
      return "Thứ Hai";
    case 2:
      return "Thứ Ba";
    case 3:
      return "Thứ Tư";
    case 4:
      return "Thứ Năm";
    case 5:
      return "Thứ Sáu";
    case 6:
      return "Thứ Bảy";
    case 7:
      return "Chủ Nhật";
    default:
      return "Không hợp lệ";
  }
}

function soChanHayLe(n) {
  return n % 2 === 0 ? "chẵn" : "lẻ";
}

function phanLoaiBMI(bmi) {
  if (bmi < 18.5) {
    return "Thiếu cân";
  } else if (bmi < 25) {
    return "Bình thường";
  } else if (bmi < 30) {
    return "Thừa cân";
  } else {
    return "Béo phì";
  }
}

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 04: CẤU TRÚC ĐIỀU KIỆN\n");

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

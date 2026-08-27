// ĐÁP ÁN — Bài 07: Mảng (Array)
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function nhanDoiMang(arr) {
  return arr.map((so) => so * 2);
}

function locSoChan(arr) {
  return arr.filter((so) => so % 2 === 0);
}

function tongMang(arr) {
  return arr.reduce((tong, so) => tong + so, 0);
}

function timTheoTen(dsNguoiDung, ten) {
  return dsNguoiDung.find((nguoiDung) => nguoiDung.ten === ten);
}

function coSoAmKhong(arr) {
  return arr.some((so) => so < 0);
}

function tatCaDeuDuong(arr) {
  return arr.every((so) => so > 0);
}

function sapXepTangDan(arr) {
  return [...arr].sort((a, b) => a - b);
}

function layTenTatCa(dsNguoiDung) {
  return dsNguoiDung.map((nguoiDung) => nguoiDung.ten);
}

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 07: MẢNG (ARRAY)\n");

  check("nhanDoiMang([1,2,3]) = [2,4,6]", nhanDoiMang([1, 2, 3]), [2, 4, 6]);
  check(
    "locSoChan([1,2,3,4,5,6]) = [2,4,6]",
    locSoChan([1, 2, 3, 4, 5, 6]),
    [2, 4, 6],
  );
  check("tongMang([1,2,3,4]) = 10", tongMang([1, 2, 3, 4]), 10);

  const dsNguoiDung = [
    { ten: "An", tuoi: 20 },
    { ten: "Bình", tuoi: 22 },
  ];
  check("timTheoTen tìm thấy 'Bình'", timTheoTen(dsNguoiDung, "Bình"), {
    ten: "Bình",
    tuoi: 22,
  });
  check(
    "timTheoTen không tìm thấy trả undefined",
    timTheoTen(dsNguoiDung, "Cường"),
    undefined,
  );

  check("coSoAmKhong([1,2,-3]) = true", coSoAmKhong([1, 2, -3]), true);
  check("coSoAmKhong([1,2,3]) = false", coSoAmKhong([1, 2, 3]), false);

  check("tatCaDeuDuong([1,2,3]) = true", tatCaDeuDuong([1, 2, 3]), true);
  check("tatCaDeuDuong([1,-2,3]) = false", tatCaDeuDuong([1, -2, 3]), false);

  check(
    "sapXepTangDan([40,5,100,25])",
    sapXepTangDan([40, 5, 100, 25]),
    [5, 25, 40, 100],
  );

  check(
    "layTenTatCa trả về mảng tên",
    layTenTatCa([{ ten: "An" }, { ten: "Bình" }]),
    ["An", "Bình"],
  );

  summary();
}

chayKiemTra();

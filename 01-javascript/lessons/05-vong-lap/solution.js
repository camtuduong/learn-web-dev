// ĐÁP ÁN — Bài 05: Vòng lặp (Loops)
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function tongTu1DenN(n) {
  let tong = 0;
  for (let i = 1; i <= n; i++) {
    tong += i;
  }
  return tong;
}

function giaiThua(n) {
  let ketQua = 1;
  let i = n;
  while (i > 1) {
    ketQua *= i;
    i--;
  }
  return ketQua;
}

function laySoChan(n) {
  const ketQua = [];
  for (let so = 1; so <= n; so++) {
    if (so % 2 === 0) ketQua.push(so);
  }
  return ketQua;
}

function demKyTu(chuoi, kyTu) {
  let soLan = 0;
  for (const c of chuoi) {
    if (c === kyTu) soLan++;
  }
  return soLan;
}

function tongCacKhoa(obj) {
  let tong = 0;
  for (const khoa in obj) {
    tong += obj[khoa];
  }
  return tong;
}

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 05: VÒNG LẶP\n");

  check("tongTu1DenN(5) = 15", tongTu1DenN(5), 15);
  check("tongTu1DenN(10) = 55", tongTu1DenN(10), 55);

  check("giaiThua(4) = 24", giaiThua(4), 24);
  check("giaiThua(0) = 1", giaiThua(0), 1);

  check("laySoChan(10) = [2,4,6,8,10]", laySoChan(10), [2, 4, 6, 8, 10]);

  check("demKyTu('banana', 'a') = 3", demKyTu("banana", "a"), 3);

  check("tongCacKhoa({a:1,b:2,c:3}) = 6", tongCacKhoa({ a: 1, b: 2, c: 3 }), 6);

  summary();
}

chayKiemTra();

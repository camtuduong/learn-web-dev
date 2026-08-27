// ĐÁP ÁN — Bài 03: Toán tử và ép kiểu (Operators & Type Coercion)
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

const tong = 15 + 27;
const noiChuoi = "5" + 3;
const truSo = "10" - 4;
const soSanhChatChe = 10 === "10";
const soSanhLong = 10 == "10";

function laSoDuong(n) {
  return n > 0;
}

const boolCuaChuoiRong = Boolean("");
const boolCuaChuoi0 = Boolean("0");
const canNang = parseInt("100kg", 10);

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 03: TOÁN TỬ VÀ ÉP KIỂU\n");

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

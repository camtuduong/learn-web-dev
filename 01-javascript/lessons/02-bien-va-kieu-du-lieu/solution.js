// ĐÁP ÁN — Bài 02: Biến và kiểu dữ liệu (Variables & Data Types)
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

const hoTen = "Đường";
let tuoi = 25;
const dangHocJS = true;
let chuaXacDinh;

function kieuDuLieuCua(giaTri) {
  return typeof giaTri;
}

const loiChao = `Xin chào, ${hoTen}! Bạn ${tuoi} tuổi.`;

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 02: BIẾN VÀ KIỂU DỮ LIỆU\n");

  check(
    "hoTen phải là chuỗi không rỗng",
    typeof hoTen === "string" && hoTen.length > 0,
    true,
  );
  check(
    "tuoi phải là số lớn hơn 0",
    typeof tuoi === "number" && tuoi > 0,
    true,
  );
  check("dangHocJS phải bằng true", dangHocJS, true);
  check("chuaXacDinh phải là undefined", chuaXacDinh, undefined);
  check("kieuDuLieuCua(123) trả về 'number'", kieuDuLieuCua(123), "number");
  check("kieuDuLieuCua('abc') trả về 'string'", kieuDuLieuCua("abc"), "string");
  check("kieuDuLieuCua(true) trả về 'boolean'", kieuDuLieuCua(true), "boolean");
  check(
    "loiChao đúng định dạng",
    loiChao,
    `Xin chào, ${hoTen}! Bạn ${tuoi} tuổi.`,
  );

  summary();
}

chayKiemTra();

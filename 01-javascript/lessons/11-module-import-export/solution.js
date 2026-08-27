// ĐÁP ÁN — Bài 11: Module — import / export
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";
import { cong, tru, nhan } from "./toanHoc.js";
import cauHinhMacDinh, { PHIEN_BAN } from "./cauHinh.js";
import { vietHoaChuCaiDau, daoNguocChuoi } from "./chuoiUtils.solution.js";

function tinhBieuThucToanHoc(a, b) {
  return nhan(cong(a, b), tru(a, b));
}

function chayKiemTra() {
  console.log("\n📚 ĐÁP ÁN BÀI 11: MODULE — IMPORT/EXPORT\n");

  check("cong(2,3) từ module toanHoc.js", cong(2, 3), 5);
  check(
    "cauHinhMacDinh.tenApp từ default export",
    cauHinhMacDinh.tenApp,
    "FastChat Học Tập",
  );
  check("PHIEN_BAN từ named export", PHIEN_BAN, "1.0.0");

  check(
    "vietHoaChuCaiDau('xin chào')",
    vietHoaChuCaiDau("xin chào"),
    "Xin chào",
  );
  check("daoNguocChuoi('abc')", daoNguocChuoi("abc"), "cba");

  check(
    "tinhBieuThucToanHoc(5, 3) = (5+3)*(5-3) = 16",
    tinhBieuThucToanHoc(5, 3),
    16,
  );

  summary();
}

chayKiemTra();

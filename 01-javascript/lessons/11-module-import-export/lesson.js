// ============================================================
// Bài 11: Module — import / export
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Ban đầu, JS trong trình duyệt không có khái niệm "module": mọi
//   file .js được nối vào chung 1 không gian tên toàn cục (global)
//   qua thẻ <script>, rất dễ đụng độ tên biến giữa các file. Khi
//   Node.js ra đời (2009), nó tự chế ra hệ thống module CommonJS
//   (`require()` / `module.exports`) để chạy JS ở server. Sau đó,
//   ES6 (2015) chuẩn hoá một cú pháp module CHÍNH THỨC dùng chung
//   cho cả trình duyệt lẫn Node: `import` / `export` — thứ bạn học
//   ở bài này. Đây là cách chia một dự án lớn thành nhiều file nhỏ,
//   mỗi file lo một nhiệm vụ — giống hệt cách backend thật (ví dụ
//   fastchat-backend/src/controllers, routes, utils đều là các
//   module riêng import lẫn nhau) hay React sau này (mỗi component
//   là một module riêng biệt).
// ============================================================

import { check, summary } from "../../helpers/check.js";

// (a) named import — import đúng tên đã được export trong file khác, đặt trong { }
import { cong, tru, nhan } from "./toanHoc.js";

// (b) default import (đặt tên tuỳ ý, không cần trùng tên lúc export default)
//     kết hợp named import cùng lúc trên 1 dòng
import cauHinhMacDinh, { PHIEN_BAN } from "./cauHinh.js";

// (c) import các hàm BẠN SẼ TỰ VIẾT trong file chuoiUtils.js — hãy mở file đó
//     làm bài tập TODO 1 & 2 trước, rồi quay lại đây
import { vietHoaChuCaiDau, daoNguocChuoi } from "./chuoiUtils.js";

// ------------------------------------------------------------
// 1. Ví dụ dùng các module đã import
// ------------------------------------------------------------
console.log(cong(2, 3), tru(5, 2), nhan(4, 3)); // 5 3 12
console.log(cauHinhMacDinh.tenApp, "- phiên bản", PHIEN_BAN);

// ------------------------------------------------------------
// 2. Bài tập
// ------------------------------------------------------------

// TODO A: Mở file `chuoiUtils.js` cùng thư mục, hoàn thiện 2 hàm
//   `vietHoaChuCaiDau` và `daoNguocChuoi` (đề bài chi tiết nằm trong file đó).

// TODO B: Viết hàm `tinhBieuThucToanHoc(a, b)` ngay tại file NÀY, dùng CẢ 3
//   hàm đã import từ toanHoc.js, trả về nhan(cong(a, b), tru(a, b))
//   (tức là biểu thức (a+b) * (a-b))
function tinhBieuThucToanHoc(a, b) {
  // TODO: viết code ở đây, dùng cong(), tru(), nhan() đã import phía trên
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("\n📚 BÀI 11: MODULE — IMPORT/EXPORT\n");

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

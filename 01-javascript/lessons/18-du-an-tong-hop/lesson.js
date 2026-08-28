// ============================================================
// Bài 18: Dự án tổng hợp — Todo Service nhiều module
// ------------------------------------------------------------
// 📖 Đây là bài chuyển từ "viết hàm" sang "thiết kế hệ thống nhỏ".
//   Bạn sẽ nối các kiến thức đã học:
//   - module import/export: tách storage và business service;
//   - async/await + fs/promises: lưu dữ liệu bền vững vào JSON;
//   - EventEmitter: phát sự kiện khi dữ liệu thay đổi;
//   - closure/private state: service tự giữ danh sách, không expose mảng gốc;
//   - immutability: trả bản sao để caller không phá state;
//   - dependency injection: thay file store thật bằng fake store khi test;
//   - testing theo AAA và kiểm tra cả lỗi, persistence, event.
//
//   Kiến trúc này là phiên bản nhỏ của backend thực tế:
//     controller -> service -> repository/store
//   Trong fastchat-backend, controller/service/model cũng tách trách nhiệm
//   tương tự; khác ở chỗ production dùng database và HTTP.
// ============================================================

import { EventEmitter } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { check, summary } from "../../helpers/check.js";
import { taoKhoLuuTru } from "./lib/taskStore.js";
import { taoDichVuCongViec } from "./lib/taskService.js";

// ------------------------------------------------------------
// 1. Bài tập nằm trong 2 module lib/
// ------------------------------------------------------------
// TODO 1: hoàn thiện lib/taskStore.js (đọc/ghi JSON an toàn)
// TODO 2: hoàn thiện lib/taskService.js (nghiệp vụ + event + private state)
// Đọc các TODO chi tiết trực tiếp trong từng file.

// ------------------------------------------------------------
// 2. Bộ kiểm tra tích hợp
// ------------------------------------------------------------
async function chayKiemTra() {
  console.log("📚 BÀI 18: DỰ ÁN TODO SERVICE NHIỀU MODULE\n");
  const thuMucTam = await mkdtemp(path.join(os.tmpdir(), "hoc-js-todo-"));
  const duongDan = path.join(thuMucTam, "du-lieu", "tasks.json");
  const suKien = new EventEmitter();
  let soLanThem = 0;
  let soLanDoiTrangThai = 0;
  let soLanXoa = 0;
  suKien.on("cong_viec.them", () => {
    soLanThem += 1;
  });
  suKien.on("cong_viec.doi_trang_thai", () => {
    soLanDoiTrangThai += 1;
  });
  suKien.on("cong_viec.xoa", () => {
    soLanXoa += 1;
  });

  try {
    const kho = taoKhoLuuTru(duongDan);
    const service = taoDichVuCongViec({ kho, suKien });

    check("khoiDong kho trống trả mảng rỗng", await service.khoiDong(), []);

    const task1 = await service.them("  Học cơ chế JS  ");
    const task2 = await service.them("Làm bài tập");
    check("them tự trim tiêu đề", task1?.tieuDe, "Học cơ chế JS");
    check("them tự cấp id 1", task1?.id, 1);
    check("task thứ hai có id 2", task2?.id, 2);
    check("task mới mặc định chưa xong", task1?.xong, false);
    check("event them phát đúng 2 lần", soLanThem, 2);

    const danhSach = service.tatCa();
    check("tatCa có 2 task", danhSach.length, 2);
    if (danhSach[0]) danhSach[0].tieuDe = "cố tình sửa bản sao";
    check(
      "service bảo vệ state khỏi mutation bên ngoài",
      service.tatCa()[0]?.tieuDe,
      "Học cơ chế JS",
    );

    const daDoi = await service.doiTrangThai(1);
    check("doiTrangThai(1) đổi xong=true", daDoi?.xong, true);
    check("event doiTrangThai phát 1 lần", soLanDoiTrangThai, 1);
    check(
      "doiTrangThai id không có trả undefined",
      await service.doiTrangThai(99),
      undefined,
    );

    let loiTieuDe = false;
    try {
      await service.them("   ");
    } catch (loi) {
      loiTieuDe = loi.message === "Tiêu đề không được rỗng";
    }
    check("từ chối tiêu đề rỗng bằng lỗi rõ ràng", loiTieuDe, true);

    check("xoa(2) trả true", await service.xoa(2), true);
    check("xoa id không có trả false", await service.xoa(99), false);
    check("event xoa phát 1 lần", soLanXoa, 1);
    check("sau khi xoá còn 1 task", service.tatCa().length, 1);

    // Persistence: tạo service mới đọc lại cùng file.
    const serviceMoi = taoDichVuCongViec({
      kho: taoKhoLuuTru(duongDan),
      suKien: new EventEmitter(),
    });
    const duLieuDocLai = await serviceMoi.khoiDong();
    check(
      "service mới đọc lại dữ liệu từ JSON",
      duLieuDocLai[0]?.tieuDe,
      "Học cơ chế JS",
    );
    check("trạng thái đã đổi được lưu bền vững", duLieuDocLai[0]?.xong, true);

    const taskMoi = await serviceMoi.them("Task sau khi khởi động lại");
    check("id tiếp tục từ max id còn lại", taskMoi?.id, 2);
  } finally {
    await rm(thuMucTam, { recursive: true, force: true });
  }

  summary();
}

await chayKiemTra();

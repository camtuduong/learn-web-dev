// ĐÁP ÁN — Bài 18: Dự án tổng hợp — Todo Service nhiều module
// Xem lesson.js và các module trong lib/ để đọc đề bài chi tiết.

import { EventEmitter } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { check, summary } from "../../helpers/check.js";
import { taoKhoLuuTru } from "./lib/taskStore.solution.js";
import { taoDichVuCongViec } from "./lib/taskService.solution.js";

async function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 18: DỰ ÁN TODO SERVICE NHIỀU MODULE\n");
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
    danhSach[0].tieuDe = "cố tình sửa bản sao";
    check(
      "service bảo vệ state khỏi mutation bên ngoài",
      service.tatCa()[0].tieuDe,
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

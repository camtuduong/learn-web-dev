// ĐÁP ÁN — Bài 09: Utility Types
// Xem file lesson.ts để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

interface CauHinhServer {
  host: string;
  cong: number;
  matKhauDB: string;
  tenDB: string;
  binhLuan?: string;
}

function taoCapNhatConfig(patch: Partial<CauHinhServer>): string {
  return JSON.stringify(patch);
}

type CauHinhCongKhai = Pick<CauHinhServer, "host" | "cong" | "tenDB">;

function layThongTinCongKhai(cfg: CauHinhServer): CauHinhCongKhai {
  return { host: cfg.host, cong: cfg.cong, tenDB: cfg.tenDB };
}

type DichThuatVietAnh = Record<string, string>;
const tuDienVietAnh: DichThuatVietAnh = {
  "xin chào": "hello",
  "cảm ơn": "thank you",
  "tạm biệt": "goodbye",
};

function dich(tuDien: DichThuatVietAnh, tuViet: string): string {
  return tuDien[tuViet] ?? "Không tìm thấy từ";
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 09: UTILITY TYPES\n");

  check(
    "taoCapNhatConfig chỉ cong",
    taoCapNhatConfig({ cong: 5432 }),
    JSON.stringify({ cong: 5432 }),
  );

  const fullCfg: CauHinhServer = {
    host: "localhost",
    cong: 5432,
    matKhauDB: "secret",
    tenDB: "main",
  };
  const cKhai = layThongTinCongKhai(fullCfg);
  check("layThongTinCongKhai có host", cKhai.host, "localhost");
  check("layThongTinCongKhai có tenDB", cKhai.tenDB, "main");

  check(
    "tuDienVietAnh có ít nhất 3 cặp",
    Object.keys(tuDienVietAnh).length >= 3,
    true,
  );
  const tuDau = Object.keys(tuDienVietAnh)[0]!;
  check(
    "dich tra được từ đầu tiên",
    dich(tuDienVietAnh, tuDau),
    tuDienVietAnh[tuDau]!,
  );
  check(
    "dich không tìm thấy",
    dich(tuDienVietAnh, "xyzabc"),
    "Không tìm thấy từ",
  );

  summary();
}

chayKiemTra();

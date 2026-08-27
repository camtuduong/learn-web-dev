// ============================================================
// Bài 09: Utility Types
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   TypeScript có một bộ "Utility Types" là các kiểu dữ liệu
//   BIẾN ĐỔI được xây dựng sẵn, giúp bạn tạo kiểu mới từ kiểu
//   đã có mà không cần copy-paste lại toàn bộ. Ví dụ: form chỉnh
//   sửa thông tin người dùng không cần điền lại toàn bộ, chỉ một
//   vài trường — lúc đó `Partial<NguoiDung>` cho phép tất cả trường
//   đều tuỳ chọn mà không cần định nghĩa lại interface mới.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

interface NguoiDungGoc {
  id: number;
  ten: string;
  email: string;
  matKhau: string;
  tuoi: number;
}

// (a) Partial<T> — làm TẤT CẢ thuộc tính của T trở thành tuỳ chọn (?)
type CapNhatNguoiDung = Partial<NguoiDungGoc>;
const patch: CapNhatNguoiDung = { ten: "Tên mới" }; // OK: không cần điền hết
console.log(patch);

// (b) Required<T> — ngược lại, làm TẤT CẢ thuộc tính BẮT BUỘC (xoá ? nếu có)

// (c) Pick<T, Keys> — chọn CHỈ MỘT SỐ thuộc tính từ T
type ThongTinCong = Pick<NguoiDungGoc, "id" | "ten" | "email">;
// Hữu ích khi chỉ muốn trả về thông tin an toàn cho client, KHÔNG có matKhau!
const congKhai: ThongTinCong = { id: 1, ten: "An", email: "an@x.com" };
console.log(congKhai);

// (d) Omit<T, Keys> — ngược lại, loại bỏ một số thuộc tính, GIỮ phần còn lại
type NguoiDungAnToan = Omit<NguoiDungGoc, "matKhau">;
const anToan: NguoiDungAnToan = {
  id: 1,
  ten: "An",
  email: "an@x.com",
  tuoi: 20,
};
console.log(anToan);

// (e) Record<Keys, Value> — tạo object mapping từ tập Keys sang kiểu Value
type DienThoai = Record<"mobi" | "nha" | "vp", string>;
const dt: DienThoai = { mobi: "0901", nha: "0281", vp: "0241" };
console.log(dt);

// (f) Readonly<T> — làm TẤT CẢ thuộc tính không thể gán lại sau khi tạo
type Config = Readonly<{ host: string; port: number }>;
const cfg: Config = { host: "localhost", port: 3000 };
// cfg.port = 4000; // ← lỗi! Readonly không cho sửa

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

interface CauHinhServer {
  host: string;
  cong: number;
  matKhauDB: string;
  tenDB: string;
  binhLuan?: string;
}

// TODO 1: Viết hàm `taoCapNhatConfig(patch: Partial<CauHinhServer>): string`
//   nhận 1 object chứa CHỈ NHỮNG TRƯỜNG CẦN CẬP NHẬT (không bắt buộc điền hết),
//   trả về JSON string của patch đó bằng JSON.stringify(patch)
function taoCapNhatConfig(patch: Partial<CauHinhServer>): string {
  // TODO: viết code ở đây
  return "";
}

// TODO 2: Định nghĩa type `CauHinhCongKhai` = Pick<CauHinhServer, "host" | "cong" | "tenDB">
//   (KHÔNG BAO GỒM matKhauDB và binhLuan — tránh lộ thông tin nhạy cảm)
type CauHinhCongKhai = Pick<CauHinhServer, "host">; // <-- sửa thành đúng 3 trường

// TODO 3: Viết hàm `layThongTinCongKhai(cfg: CauHinhServer): CauHinhCongKhai`
//   trả về object chỉ chứa host, cong, tenDB — KHÔNG có matKhauDB
function layThongTinCongKhai(cfg: CauHinhServer): CauHinhCongKhai {
  // TODO: viết code ở đây (chỉ return 3 trường an toàn)
  return { host: cfg.host };
}

// TODO 4: Định nghĩa `DichThuatVietAnh = Record<string, string>` (object map
//   từ từ tiếng Việt sang tiếng Anh), rồi tạo 1 object có ít nhất 3 cặp
type DichThuatVietAnh = Record<string, string>; // đã đúng, không cần sửa
const tuDienVietAnh: DichThuatVietAnh = {
  // TODO: thêm ít nhất 3 cặp "tiếng Việt": "English"
};

// TODO 5: Viết hàm `dich(tuDien: DichThuatVietAnh, tuViet: string): string`
//   trả về bản dịch, hoặc "Không tìm thấy từ" nếu không có trong từ điển
function dich(tuDien: DichThuatVietAnh, tuViet: string): string {
  // TODO: viết code ở đây (gợi ý: tuDien[tuViet] ?? "Không tìm thấy từ")
  return "";
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra(): void {
  console.log("📚 BÀI 09: UTILITY TYPES\n");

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
  // Nếu làm đúng, TypeScript sẽ báo lỗi nếu bạn cố truy cập cKhai.matKhauDB (không có trong type)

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

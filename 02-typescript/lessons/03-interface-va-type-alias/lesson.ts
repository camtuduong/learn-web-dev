// ============================================================
// Bài 03: Interface và Type Alias
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Phần lớn dữ liệu thực tế là OBJECT (người dùng, sản phẩm, tin
//   nhắn...). `interface` và `type` là 2 cách TypeScript cho phép
//   bạn đặt tên và mô tả trước "hình dạng" (shape) của một object:
//   nó có những thuộc tính gì, kiểu gì, thuộc tính nào bắt buộc,
//   thuộc tính nào tuỳ chọn. Nhờ vậy, khi bạn gõ `nguoiDung.` trong
//   VS Code, trình soạn thảo sẽ gợi ý CHÍNH XÁC các thuộc tính có
//   sẵn — không cần đoán mò hay đọc lại code cũ.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) interface - cách phổ biến nhất để mô tả hình dạng 1 object
interface NguoiDung {
  id: number;
  ten: string;
  email?: string; // dấu ? nghĩa là thuộc tính TUỲ CHỌN (có thể không có)
  readonly ngayTao: string; // readonly: không thể gán lại giá trị sau khi tạo
}

const nguoiDung1: NguoiDung = {
  id: 1,
  ten: "An",
  ngayTao: "2024-01-01",
};
// nguoiDung1.ngayTao = "2025-01-01"; // ← lỗi! readonly không cho sửa

// (b) extends - 1 interface có thể "kế thừa" các thuộc tính của interface khác
interface NhanVien extends NguoiDung {
  luong: number;
  phongBan: string;
}
const nhanVien1: NhanVien = {
  id: 2,
  ten: "Bình",
  ngayTao: "2024-02-01",
  luong: 15000000,
  phongBan: "Kỹ thuật",
};
console.log(nhanVien1);

// (c) type alias - đặt tên cho MỘT KIỂU BẤT KỲ (object, union, primitive...)
// Với object, `type` và `interface` gần như tương đương; điểm khác chính:
// - `interface` có thể được "mở rộng" thêm ở nơi khác (declaration merging)
// - `type` linh hoạt hơn khi mô tả union (`"a" | "b"`), intersection (`A & B`)...
// Quy tắc chung: dùng `interface` cho hình dạng object/class, dùng `type` cho
// mọi thứ còn lại (union, alias cho kiểu nguyên thuỷ, kiểu hàm...)
type ToaDo = {
  x: number;
  y: number;
};
function tinhKhoangCach(a: ToaDo, b: ToaDo): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}
console.log(tinhKhoangCach({ x: 0, y: 0 }, { x: 3, y: 4 })); // 5

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Định nghĩa interface `SanPham` có các thuộc tính:
//   - id: number (readonly, không được đổi sau khi tạo)
//   - ten: string
//   - gia: number
//   - moTa: string (TUỲ CHỌN - không bắt buộc phải có)
interface SanPham {
  // TODO: viết các thuộc tính ở đây
}

// TODO 2: Viết hàm `taoSanPham` nhận (id: number, ten: string, gia: number),
//   trả về 1 object đúng kiểu SanPham (không cần moTa)
function taoSanPham(id: number, ten: string, gia: number): SanPham {
  // TODO: viết code ở đây
  return {} as SanPham;
}

// TODO 3: Viết hàm `apDungGiamGia` nhận (sp: SanPham, phanTramGiam: number),
//   trả về MỘT OBJECT MỚI (không sửa sp gốc — dùng spread {...sp}) với `gia`
//   đã giảm đi phanTramGiam% . Ví dụ: giá 100, giảm 20% => giá mới 80
function apDungGiamGia(sp: SanPham, phanTramGiam: number): SanPham {
  // TODO: viết code ở đây
  return sp;
}

// TODO 4: Định nghĩa type alias `KichThuoc` là 1 object { rong: number; cao: number }
//   rồi viết hàm `tinhDienTich(kt: KichThuoc): number` trả về rong * cao
type KichThuoc = {
  // TODO: viết các thuộc tính ở đây
};
function tinhDienTich(kt: KichThuoc): number {
  // TODO: viết code ở đây
  return 0;
}

// TODO 5: Định nghĩa interface `SanPhamGiamGia` KẾ THỪA (extends) từ `SanPham`,
//   thêm thuộc tính `phanTramGiam: number`
interface SanPhamGiamGia extends SanPham {
  // TODO: viết thuộc tính ở đây
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra(): void {
  console.log("📚 BÀI 03: INTERFACE VÀ TYPE ALIAS\n");

  const sp = taoSanPham(1, "Bàn phím", 500000);
  check("taoSanPham trả về đúng id", sp.id, 1);
  check("taoSanPham trả về đúng tên", sp.ten, "Bàn phím");
  check("taoSanPham trả về đúng giá", sp.gia, 500000);

  const spGiamGia = apDungGiamGia(sp, 20);
  check("apDungGiamGia: giá giảm đúng 20%", spGiamGia.gia, 400000);
  check("apDungGiamGia KHÔNG sửa object gốc", sp.gia, 500000);

  check(
    "tinhDienTich({rong: 4, cao: 5}) = 20",
    tinhDienTich({ rong: 4, cao: 5 }),
    20,
  );

  const spgg: SanPhamGiamGia = {
    id: 2,
    ten: "Chuột",
    gia: 200000,
    phanTramGiam: 10,
  };
  check("SanPhamGiamGia có đủ thuộc tính kế thừa", spgg.ten, "Chuột");
  check("SanPhamGiamGia có thuộc tính riêng", spgg.phanTramGiam, 10);

  summary();
}

chayKiemTra();

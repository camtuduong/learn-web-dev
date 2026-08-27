// ============================================================
// Bài 08: Union và Intersection Type
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Dữ liệu thực tế không phải lúc nào cũng là 1 kiểu duy nhất.
//   - `Union` (A | B): giá trị CÓ THỂ là kiểu A HOẶC kiểu B (hoặc nhiều hơn).
//     Ví dụ thực tế: giá trị id có thể là số hoặc chuỗi; trạng thái
//     có thể là một trong các chuỗi cụ thể.
//   - `Intersection` (A & B): giá trị là kiểu A VÀ CŨNG ĐỒNG THỜI là kiểu B
//     (có đủ thuộc tính của cả hai), thường dùng để hợp nhất 2 interface.
//   Hiểu union là nền tảng để học "narrowing" — cách TypeScript
//   thu hẹp kiểu bên trong một nhánh `if` — kỹ thuật xuất hiện
//   rất nhiều khi xử lý dữ liệu API trả về.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) Union type: `A | B`
type Id = number | string; // id có thể là số hoặc chuỗi
function chuanHoaId(id: Id): string {
  if (typeof id === "number") {
    return `ID-${id.toString().padStart(3, "0")}`; // trong nhánh này, TS biết id là number
  }
  return id.toUpperCase(); // ở đây, TS biết id phải là string
}
console.log(chuanHoaId(7)); // "ID-007"
console.log(chuanHoaId("abc")); // "ABC"

// (b) Literal type union: chỉ cho phép 1 tập GIÁ TRỊ CỤ THỂ — rất mạnh!
type MauDen = "đỏ" | "xanh" | "vàng";
function moTaMau(mau: MauDen): string {
  return `Màu ${mau}`;
}
// moTaMau("tím"); // ← lỗi! "tím" không phải là giá trị hợp lệ của MauDen

// (c) Intersection type: `A & B` — đối tượng phải có ĐỦ thuộc tính của CẢ 2
interface CoBanInfo {
  ten: string;
  tuoi: number;
}
interface ChuanNhan {
  luong: number;
  phongBan: string;
}
type NhanVienDayDu = CoBanInfo & ChuanNhan; // phải có đủ ten+tuoi+luong+phongBan
const nv: NhanVienDayDu = {
  ten: "An",
  tuoi: 20,
  luong: 10000000,
  phongBan: "KT",
};
console.log(nv);

// (d) Discriminated union (union phân biệt) — pattern rất phổ biến với Redux/useReducer:
//   Mỗi variant của union có 1 thuộc tính "thẻ" (discriminant) với giá trị literal cụ thể
type KetQuaApiMang =
  | { trangThai: "thanh-cong"; duLieu: string[] }
  | { trangThai: "loi"; thongBaoLoi: string };

function xuLyKetQua(ketQua: KetQuaApiMang): string {
  if (ketQua.trangThai === "thanh-cong") {
    return `OK: ${ketQua.duLieu.join(", ")}`;
    // trong nhánh này TS biết ketQua.duLieu tồn tại — an toàn để truy cập
  }
  return `Lỗi: ${ketQua.thongBaoLoi}`; // nhánh còn lại TS biết là "loi", có thongBaoLoi
}
console.log(xuLyKetQua({ trangThai: "thanh-cong", duLieu: ["a", "b"] }));

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Định nghĩa type alias `MauSac` là literal union của "đỏ", "xanh", "tím"
type MauSac = ""; // <-- sửa lại thành literal union 3 giá trị

// TODO 2: Viết hàm `maHexCuaMau(mau: MauSac): string` trả về mã hex tương ứng:
//   "đỏ" -> "#FF0000", "xanh" -> "#0000FF", "tím" -> "#800080"
function maHexCuaMau(mau: MauSac): string {
  // TODO: viết code ở đây (switch hoặc if/else)
  return "";
}

// TODO 3: Định nghĩa type `KetQuaTinhToan` là discriminated union:
//   - Nếu thanhCong: true, có thêm thuộc tính `ketQua: number`
//   - Nếu thanhCong: false, có thêm thuộc tính `loiSai: string`
type KetQuaTinhToan =
  | { thanhCong: true; ketQua: number }
  | { thanhCong: false; loiSai: string };

// TODO 4: Viết hàm `chia(a: number, b: number): KetQuaTinhToan`:
//   - Nếu b === 0: trả về { thanhCong: false, loiSai: "Không thể chia cho 0" }
//   - Ngược lại: trả về { thanhCong: true, ketQua: a / b }
function chia(a: number, b: number): KetQuaTinhToan {
  // TODO: viết code ở đây
  return { thanhCong: false, loiSai: "Chưa cài đặt" };
}

// TODO 5: Định nghĩa 2 interface rồi dùng intersection:
//   interface `CoBanNguoiDung`: { ten: string; email: string }
//   interface `QuyenNguoiDung`: { vaiTro: "admin" | "user"; coTheSua: boolean }
//   type `NguoiDungDayDu` = CoBanNguoiDung & QuyenNguoiDung
interface CoBanNguoiDung {
  // TODO: viết thuộc tính ở đây
}
interface QuyenNguoiDung {
  // TODO: viết thuộc tính ở đây
}
type NguoiDungDayDu = CoBanNguoiDung & QuyenNguoiDung;

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra(): void {
  console.log("📚 BÀI 08: UNION VÀ INTERSECTION TYPE\n");

  check("maHexCuaMau('đỏ')", maHexCuaMau("đỏ"), "#FF0000");
  check("maHexCuaMau('xanh')", maHexCuaMau("xanh"), "#0000FF");
  check("maHexCuaMau('tím')", maHexCuaMau("tím"), "#800080");

  const ok = chia(10, 2);
  check("chia(10,2) thanhCong = true", ok.thanhCong, true);
  check("chia(10,2) ketQua = 5", ok.thanhCong ? ok.ketQua : -1, 5);

  const loi = chia(5, 0);
  check("chia(5,0) thanhCong = false", loi.thanhCong, false);
  check(
    "chia(5,0) loiSai",
    !loi.thanhCong ? loi.loiSai : "",
    "Không thể chia cho 0",
  );

  const admin: NguoiDungDayDu = {
    ten: "An",
    email: "an@x.com",
    vaiTro: "admin",
    coTheSua: true,
  };
  check("NguoiDungDayDu có ten", admin.ten, "An");
  check("NguoiDungDayDu có vaiTro", admin.vaiTro, "admin");

  summary();
}

chayKiemTra();

// ============================================================
// Bài 05: Mảng, Tuple, Enum
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Bài 02 đã học mảng có kiểu cơ bản (`number[]`). Bài này đi sâu
//   hơn: `tuple` cho phép mô tả 1 mảng có SỐ LƯỢNG và KIỂU của
//   từng vị trí CỐ ĐỊNH (ví dụ: [tên, tuổi] luôn là [string, number])
//   — hữu ích hơn union rời rạc. `enum` cho phép đặt tên có ý nghĩa
//   cho một nhóm hằng số liên quan (ví dụ trạng thái đơn hàng), thay
//   vì rải rác các chuỗi "magic string" như "pending"/"done" khắp
//   code mà gõ sai một ký tự cũng không ai biết.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) readonly array — mảng không được phép sửa đổi (không push/pop/sort được)
const mauCoDinh: readonly string[] = ["đỏ", "xanh", "vàng"];
// mauCoDinh.push("tím"); // ← lỗi! readonly không cho sửa

// (b) Tuple — mảng có ĐỘ DÀI và KIỂU từng vị trí cố định
let toaDo: [number, number] = [10, 20]; // vị trí 0 luôn là x (number), vị trí 1 là y
let nguoiDung: [string, number] = ["An", 20]; // [tên, tuổi]
console.log(toaDo[0], nguoiDung[0]); // 10 "An"
// nguoiDung = [20, "An"]; // ← lỗi! sai thứ tự kiểu dữ liệu

// (c) enum (kiểu số - numeric enum) — mặc định bắt đầu từ 0, tăng dần
enum TrangThaiDonHang {
  ChoXuLy, // 0
  DangGiao, // 1
  HoanThanh, // 2
  DaHuy, // 3
}
const trangThaiHienTai: TrangThaiDonHang = TrangThaiDonHang.DangGiao;
console.log(trangThaiHienTai); // 1
console.log(TrangThaiDonHang[1]); // "DangGiao" - enum số có thể tra ngược tên từ giá trị

// (d) enum kiểu chuỗi (string enum) — RÕ NGHĨA HƠN khi log/debug vì in ra là chữ,
// không phải số khó đoán; đây là dạng enum được khuyên dùng nhiều hơn trong thực tế
enum VaiTro {
  Admin = "ADMIN",
  NguoiDung = "USER",
  Khach = "GUEST",
}
function moTaVaiTro(vt: VaiTro): string {
  if (vt === VaiTro.Admin) return "Quản trị viên";
  if (vt === VaiTro.NguoiDung) return "Người dùng thường";
  return "Khách";
}
console.log(moTaVaiTro(VaiTro.Admin)); // "Quản trị viên"

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết hàm `taoDiem(x: number, y: number)` trả về 1 TUPLE kiểu [number, number]
function taoDiem(x: number, y: number): [number, number] {
  // TODO: viết code ở đây
  return [0, 0];
}

// TODO 2: Viết hàm `khoangCachDenGoc(diem: [number, number]): number` tính khoảng
//   cách Euclid từ điểm đó đến gốc toạ độ (0, 0)
//   Gợi ý: Math.sqrt(x*x + y*y), với x = diem[0], y = diem[1]
function khoangCachDenGoc(diem: [number, number]): number {
  // TODO: viết code ở đây
  return 0;
}

// TODO 3: Viết hàm `tongMangChiDoc(cacSo: readonly number[]): number` tính tổng
//   các phần tử (readonly không ngăn bạn ĐỌC, chỉ ngăn bạn SỬA mảng)
function tongMangChiDoc(cacSo: readonly number[]): number {
  // TODO: viết code ở đây
  return 0;
}

// TODO 4: Định nghĩa enum `MucDoUuTien` kiểu số với 3 giá trị theo đúng thứ tự:
//   Thap, TrungBinh, Cao (TS sẽ tự đánh số 0, 1, 2)
enum MucDoUuTien {
  // TODO: khai báo 3 giá trị Thap, TrungBinh, Cao ở đây
}

// TODO 5: Viết hàm `soSanhUuTien(a: MucDoUuTien, b: MucDoUuTien): boolean` trả về
//   true nếu mức ưu tiên `a` CAO HƠN `b` (giá trị enum lớn hơn = ưu tiên cao hơn)
function soSanhUuTien(a: MucDoUuTien, b: MucDoUuTien): boolean {
  // TODO: viết code ở đây
  return false;
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra(): void {
  console.log("📚 BÀI 05: MẢNG, TUPLE, ENUM\n");

  check("taoDiem(3, 4) trả về tuple đúng", taoDiem(3, 4), [3, 4]);
  check("khoangCachDenGoc([3, 4]) = 5", khoangCachDenGoc([3, 4]), 5);
  check("tongMangChiDoc([1,2,3,4]) = 10", tongMangChiDoc([1, 2, 3, 4]), 10);

  check("MucDoUuTien.Thap = 0", MucDoUuTien.Thap, 0);
  check("MucDoUuTien.Cao = 2", MucDoUuTien.Cao, 2);

  check(
    "soSanhUuTien(Cao, Thap) = true",
    soSanhUuTien(MucDoUuTien.Cao, MucDoUuTien.Thap),
    true,
  );
  check(
    "soSanhUuTien(Thap, Cao) = false",
    soSanhUuTien(MucDoUuTien.Thap, MucDoUuTien.Cao),
    false,
  );

  summary();
}

chayKiemTra();

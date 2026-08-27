// ============================================================
// Bài 04: Hàm (Functions) trong TypeScript
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Hàm là nơi ta viết logic xử lý — và cũng là nơi TypeScript
//   phát huy tác dụng rõ nhất: khi bạn khai báo kiểu tham số và
//   kiểu trả về, TS sẽ báo lỗi NGAY nếu bạn gọi hàm sai cách (thiếu
//   tham số, truyền sai kiểu...) thay vì để lỗi trôi đến tận lúc
//   chạy chương trình.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) Kiểu tham số và kiểu trả về (đã dùng ở các bài trước, ôn lại)
function cong(a: number, b: number): number {
  return a + b;
}

// (b) Tham số tuỳ chọn `?:` — PHẢI đứng SAU các tham số bắt buộc
function gioiThieu(ten: string, tuoi?: number): string {
  if (tuoi === undefined) return `Tôi tên ${ten}.`;
  return `Tôi tên ${ten}, ${tuoi} tuổi.`;
}
console.log(gioiThieu("An")); // "Tôi tên An."
console.log(gioiThieu("An", 20)); // "Tôi tên An, 20 tuổi."

// (c) Tham số mặc định (default parameter) - TS tự suy ra kiểu từ giá trị mặc định
function chaoHoi(ten: string, loiChao = "Xin chào") {
  return `${loiChao}, ${ten}!`;
}
console.log(chaoHoi("Bình")); // "Xin chào, Bình!"

// (d) Rest parameter có kiểu — `...tenBien: KieuPhanTu[]`
function tongNhieuSo(...cacSo: number[]): number {
  return cacSo.reduce((tong, so) => tong + so, 0);
}
console.log(tongNhieuSo(1, 2, 3, 4)); // 10

// (e) void — dùng khi hàm KHÔNG trả về giá trị gì có ý nghĩa (chỉ để gây hiệu ứng
// phụ như console.log, ghi log...)
function inThongBao(noiDung: string): void {
  console.log(`[Thông báo] ${noiDung}`);
}
inThongBao("Xin chào!");

// (f) Function type expression — đặt tên cho "hình dạng" của 1 hàm bằng type alias,
// hữu ích khi cần truyền 1 hàm làm tham số cho hàm khác (callback)
type PhepToan = (a: number, b: number) => number;
function apDungPhepToan(a: number, b: number, phepToan: PhepToan): number {
  return phepToan(a, b);
}
console.log(apDungPhepToan(4, 2, cong)); // 6
console.log(apDungPhepToan(4, 2, (x, y) => x * y)); // 8 - truyền thẳng arrow function

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết hàm `nhanBa(n: number): number` trả về n * 3
function nhanBa(n: number): number {
  // TODO: viết code ở đây
  return 0;
}

// TODO 2: Viết hàm `taoDiaChi(duong: string, thanhPho?: string): string`
//   - Nếu KHÔNG có thanhPho: trả về chỉ `duong`
//   - Nếu CÓ thanhPho: trả về `"<duong>, <thanhPho>"`
function taoDiaChi(duong: string, thanhPho?: string): string {
  // TODO: viết code ở đây
  return "";
}

// TODO 3: Viết hàm `tinhTrungBinh(...cacSo: number[]): number` dùng rest
//   parameter, trả về trung bình cộng của tất cả các số truyền vào
//   (giả sử luôn có ít nhất 1 số được truyền vào)
function tinhTrungBinh(...cacSo: number[]): number {
  // TODO: viết code ở đây
  return 0;
}

// TODO 4: Định nghĩa type `BoLoc` là 1 hàm nhận (n: number) và trả về boolean,
//   rồi viết hàm `locMang(arr: number[], boLoc: BoLoc): number[]` áp dụng boLoc
//   cho từng phần tử (gợi ý: dùng arr.filter(boLoc))
type BoLoc = (n: number) => boolean;
function locMang(arr: number[], boLoc: BoLoc): number[] {
  // TODO: viết code ở đây
  return [];
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra(): void {
  console.log("📚 BÀI 04: HÀM (FUNCTIONS)\n");

  check("nhanBa(5) = 15", nhanBa(5), 15);
  check("nhanBa(-2) = -6", nhanBa(-2), -6);

  check("taoDiaChi không có thành phố", taoDiaChi("123 Lê Lợi"), "123 Lê Lợi");
  check(
    "taoDiaChi có thành phố",
    taoDiaChi("123 Lê Lợi", "Đà Nẵng"),
    "123 Lê Lợi, Đà Nẵng",
  );

  check("tinhTrungBinh(2, 4, 6) = 4", tinhTrungBinh(2, 4, 6), 4);
  check("tinhTrungBinh(10) = 10", tinhTrungBinh(10), 10);

  check(
    "locMang lọc số chẵn",
    locMang([1, 2, 3, 4, 5, 6], (n) => n % 2 === 0),
    [2, 4, 6],
  );

  summary();
}

chayKiemTra();

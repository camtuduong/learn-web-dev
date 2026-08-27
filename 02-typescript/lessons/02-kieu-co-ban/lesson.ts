// ============================================================
// Bài 02: Kiểu cơ bản (Basic Types)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Đây là viên gạch đầu tiên của TypeScript: khai báo RÕ RÀNG một
//   biến/tham số có kiểu dữ liệu gì, để trình biên dịch tự động
//   kiểm tra bạn có dùng đúng kiểu hay không — bắt lỗi ngay lúc
//   viết code (compile time) thay vì chờ chương trình chạy rồi mới
//   sập (runtime).
// ============================================================

import { check, summary } from "../../helpers/check.js";
// Lưu ý: dù file này là .ts, khi import ta vẫn viết đuôi ".js" (không phải ".ts")!
// Đây là quy ước của TypeScript khi biên dịch ra ES Module: sau khi build, file
// check.ts sẽ trở thành check.js, nên import cũng "nhìn về tương lai" luôn viết .js.

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) Khai báo kiểu tường minh (explicit type annotation): `bien: KieuDuLieu`
let ten: string = "An";
let tuoi: number = 20;
let dangHoc: boolean = true;
console.log(ten, tuoi, dangHoc);

// (b) Type inference — TypeScript ĐỦ THÔNG MINH để tự suy ra kiểu nếu bạn gán
// giá trị ngay lúc khai báo, không bắt buộc phải viết `: string` mọi lúc
let thanhPho = "Hà Nội"; // TS tự hiểu đây là string, không cần viết `: string`
// thanhPho = 42; // ← nếu bỏ comment dòng này, TS sẽ báo lỗi ngay lập tức!

// (c) Mảng có kiểu: `KieuPhanTu[]` hoặc `Array<KieuPhanTu>` (2 cách viết như nhau)
const diemSo: number[] = [8, 9, 7.5];
const danhSachTen: Array<string> = ["An", "Bình"];
console.log(diemSo, danhSachTen);

// (d) `any` — TẮT HOÀN TOÀN việc kiểm tra kiểu (như quay lại JS thường) — TRÁNH DÙNG!
let bienAny: any = "chuỗi";
bienAny = 42; // TS không báo lỗi gì cả, dù rất có thể đây là bug không mong muốn

// (e) `unknown` — an toàn hơn `any` rất nhiều: vẫn nhận MỌI giá trị, nhưng BẮT BUỘC
// phải kiểm tra kiểu (gọi là "narrowing" - thu hẹp kiểu) trước khi dùng nó
function xuLyGiaTri(gt: unknown): string {
  if (typeof gt === "string") {
    return gt.toUpperCase(); // trong nhánh này, TS biết chắc gt là string
  }
  if (typeof gt === "number") {
    return gt.toFixed(2);
  }
  return "Không xác định";
}
console.log(xuLyGiaTri("hello"), xuLyGiaTri(3.14159), xuLyGiaTri(true));

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Khai báo biến `hoTen` với kiểu tường minh `string`, gán tên của bạn
let hoTen: string = ""; // <-- sửa giá trị này

// TODO 2: Khai báo biến `namSinh` với kiểu tường minh `number`, gán năm sinh > 1900
let namSinh: number = 0; // <-- sửa giá trị này

// TODO 3: Khai báo mảng `diemThi` kiểu number[], chứa ít nhất 3 số
const diemThi: number[] = []; // <-- thêm ít nhất 3 phần tử vào mảng này

// TODO 4: Viết hàm `tinhDiemTrungBinh` nhận vào 1 mảng number[], trả về number
//   là điểm trung bình (tổng chia cho số lượng phần tử)
function tinhDiemTrungBinh(diem: number[]): number {
  // TODO: viết code ở đây
  return 0;
}

// TODO 5: Viết hàm `moTaGiaTri` nhận tham số kiểu `unknown`, dùng `typeof` để
//   kiểm tra: nếu là string trả về "Chuỗi: <giá trị>", nếu là number trả về
//   "Số: <giá trị>", còn lại trả về "Không rõ kiểu"
function moTaGiaTri(gt: unknown): string {
  // TODO: viết code ở đây (nhớ dùng typeof để "thu hẹp" kiểu trước khi dùng gt)
  return "";
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra(): void {
  console.log("📚 BÀI 02: KIỂU CƠ BẢN\n");

  check(
    "hoTen phải là chuỗi không rỗng",
    typeof hoTen === "string" && hoTen.length > 0,
    true,
  );
  check(
    "namSinh phải là số hợp lệ",
    typeof namSinh === "number" && namSinh > 1900,
    true,
  );
  check("diemThi có ít nhất 3 phần tử", diemThi.length >= 3, true);

  check("tinhDiemTrungBinh([8, 9, 10]) = 9", tinhDiemTrungBinh([8, 9, 10]), 9);
  check("tinhDiemTrungBinh([5, 5]) = 5", tinhDiemTrungBinh([5, 5]), 5);

  check("moTaGiaTri('abc') = 'Chuỗi: abc'", moTaGiaTri("abc"), "Chuỗi: abc");
  check("moTaGiaTri(42) = 'Số: 42'", moTaGiaTri(42), "Số: 42");
  check(
    "moTaGiaTri(true) = 'Không rõ kiểu'",
    moTaGiaTri(true),
    "Không rõ kiểu",
  );

  summary();
}

chayKiemTra();

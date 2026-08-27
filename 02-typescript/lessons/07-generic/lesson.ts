// ============================================================
// Bài 07: Generic (Kiểu tổng quát)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Giả sử bạn muốn viết hàm "lấy phần tử đầu tiên của mảng" —
//   nếu không có Generic, bạn phải viết riêng `lấyĐầuNumber(arr:
//   number[])`, `lấyĐầuString(arr: string[])`, v.v. — rất lặp lại.
//   Generic (dùng ký hiệu `<T>` — T là viết tắt của "Type") cho
//   phép bạn viết hàm/class chỉ MỘT LẦN nhưng hoạt động an toàn
//   với MỌI kiểu dữ liệu. Đây là công cụ giúp TypeScript "siêu
//   linh hoạt" nhưng vẫn đảm bảo kiểu dữ liệu. Bạn đã dùng Generic
//   từ đầu khoá mà không hay: `check<T>()` trong helpers/check.ts
//   là một hàm Generic!
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) Hàm Generic - <T> là "tham số kiểu", được suy ra khi gọi hàm
function layPhanTuDau<T>(arr: T[]): T | undefined {
  return arr[0];
}
console.log(layPhanTuDau([1, 2, 3])); // 1 — TS biết đây là number
console.log(layPhanTuDau(["a", "b"])); // "a" — TS biết đây là string

// (b) Nhiều tham số kiểu
function ghepDoi<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
console.log(ghepDoi("An", 20)); // ["An", 20] — TS tự suy ra [string, number]

// (c) Ràng buộc kiểu generic bằng `extends` — T phải có những thuộc tính nhất định
function layTen<T extends { ten: string }>(obj: T): string {
  return obj.ten; // TS biết T CÓ thuộc tính `ten` (string), nên an toàn để đọc
}
console.log(layTen({ ten: "An", tuoi: 20 })); // "An"
// console.log(layTen(42)); // ← lỗi! số 42 không có thuộc tính `ten`

// (d) Interface/class Generic
interface HopChua<T> {
  giaTri: T;
  moTa: string;
}
const hopSo: HopChua<number> = { giaTri: 42, moTa: "số bốn mươi hai" };
const hopChuoi: HopChua<string> = { giaTri: "hello", moTa: "lời chào" };
console.log(hopSo.giaTri, hopChuoi.giaTri); // 42 "hello"

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết hàm generic `daoChuieu<T>(arr: T[]): T[]` trả về mảng ĐẢO NGƯỢC
//   mà KHÔNG sửa mảng gốc (gợi ý: [...arr].reverse())
function daoChuieu<T>(arr: T[]): T[] {
  // TODO: viết code ở đây
  return [];
}

// TODO 2: Viết hàm generic `timPhanTu<T>(arr: T[], dieuKien: (item: T) => boolean): T | undefined`
//   trả về phần tử đầu tiên thoả mãn điều kiện (gợi ý: arr.find(dieuKien))
function timPhanTu<T>(arr: T[], dieuKien: (item: T) => boolean): T | undefined {
  // TODO: viết code ở đây
  return undefined;
}

// TODO 3: Viết hàm generic bị RÀNG BUỘC `tongCacThuocTinh<T extends { gia: number }>(
//   arr: T[]): number` trả về tổng `gia` của tất cả phần tử trong mảng
//   (nhờ ràng buộc T extends { gia: number }, TS biết chắc arr[i].gia tồn tại)
function tongCacThuocTinh<T extends { gia: number }>(arr: T[]): number {
  // TODO: viết code ở đây
  return 0;
}

// TODO 4: Định nghĩa interface generic `KetQuaApi<T>` có 2 thuộc tính:
//   - `thanhCong: boolean`
//   - `duLieu: T` (kiểu generic)
//   rồi viết hàm `taoKetQuaThanhCong<T>(duLieu: T): KetQuaApi<T>` trả về object
//   với thanhCong = true và duLieu = duLieu được truyền vào
interface KetQuaApi<T> {
  // TODO: viết thuộc tính ở đây
}
function taoKetQuaThanhCong<T>(duLieu: T): KetQuaApi<T> {
  // TODO: viết code ở đây
  return { thanhCong: false, duLieu } as KetQuaApi<T>;
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra(): void {
  console.log("📚 BÀI 07: GENERIC\n");

  check("daoChuieu([1,2,3]) = [3,2,1]", daoChuieu([1, 2, 3]), [3, 2, 1]);
  check("daoChuieu(['a','b']) = ['b','a']", daoChuieu(["a", "b"]), ["b", "a"]);
  const goc = [1, 2, 3];
  daoChuieu(goc);
  check("daoChuieu KHÔNG sửa mảng gốc", goc, [1, 2, 3]);

  check(
    "timPhanTu tìm số > 3",
    timPhanTu([1, 2, 3, 4, 5], (n) => n > 3),
    4,
  );
  check(
    "timPhanTu không tìm thấy trả undefined",
    timPhanTu([1, 2], (n) => n > 10),
    undefined,
  );

  const dsSanPham = [
    { ten: "A", gia: 100 },
    { ten: "B", gia: 200 },
    { ten: "C", gia: 50 },
  ];
  check("tongCacThuocTinh = 350", tongCacThuocTinh(dsSanPham), 350);

  const ketQua = taoKetQuaThanhCong({ ten: "An", tuoi: 20 });
  check("KetQuaApi.thanhCong = true", ketQua.thanhCong, true);
  check("KetQuaApi.duLieu.ten = 'An'", ketQua.duLieu.ten, "An");

  summary();
}

chayKiemTra();

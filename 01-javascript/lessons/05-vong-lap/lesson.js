// ============================================================
// Bài 05: Vòng lặp (Loops)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Máy tính giỏi nhất ở việc lặp đi lặp lại một thao tác hàng
//   nghìn lần mà không than phiền — đó là lý do vòng lặp là một
//   trong những cấu trúc quan trọng nhất của lập trình. JS có
//   nhiều loại vòng lặp cho từng tình huống khác nhau; hiểu đúng
//   loại nào dùng khi nào sẽ giúp code của bạn rõ ràng hơn.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) for - khi biết trước số lần lặp
for (let i = 0; i < 3; i++) {
  console.log("for lần thứ", i);
}

// (b) while - lặp khi còn thoả điều kiện (không biết trước số lần)
let dem = 0;
while (dem < 3) {
  console.log("while lần thứ", dem);
  dem++; // ĐỪNG QUÊN dòng này, nếu không sẽ lặp vô hạn!
}

// (c) do...while - giống while nhưng LUÔN chạy ít nhất 1 lần
let x = 10;
do {
  console.log("do...while chạy dù điều kiện sai:", x);
} while (x < 5);

// (d) for...of - duyệt qua GIÁ TRỊ của mảng/chuỗi (dùng nhiều nhất với mảng)
for (const kyTu of "abc") {
  console.log("ký tự:", kyTu);
}

// (e) for...in - duyệt qua KHOÁ (key) của object (ít dùng với mảng vì dễ nhầm lẫn)
const nguoiDung = { ten: "An", tuoi: 20 };
for (const khoa in nguoiDung) {
  console.log(khoa, "=", nguoiDung[khoa]);
}

// (f) break (thoát vòng lặp ngay) và continue (bỏ qua lần lặp hiện tại)
for (let i = 0; i < 10; i++) {
  if (i === 3) continue; // bỏ qua khi i = 3
  if (i === 6) break; // dừng hẳn khi i = 6
  console.log("break/continue demo:", i);
}

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết hàm `tongTu1DenN(n)` tính tổng các số từ 1 đến n bằng vòng lặp `for`
function tongTu1DenN(n) {
  // TODO: viết code ở đây (gợi ý: dùng biến `tong = 0` rồi cộng dồn trong vòng lặp)
}

// TODO 2: Viết hàm `giaiThua(n)` tính n! (giai thừa) bằng vòng lặp `while`
//   Ví dụ: giaiThua(4) = 4 * 3 * 2 * 1 = 24. Quy ước giaiThua(0) = 1.
function giaiThua(n) {
  // TODO: viết code ở đây
}

// TODO 3: Viết hàm `laySoChan(n)` trả về MẢNG các số chẵn từ 1 đến n (dùng `for`)
//   Ví dụ: laySoChan(10) => [2, 4, 6, 8, 10]
function laySoChan(n) {
  const ketQua = [];
  // TODO: dùng vòng lặp for, nếu số chẵn thì ketQua.push(so)
  return ketQua;
}

// TODO 4: Viết hàm `demKyTu(chuoi, kyTu)` đếm số lần `kyTu` xuất hiện trong `chuoi`
//   (dùng `for...of` để duyệt qua từng ký tự trong chuỗi)
function demKyTu(chuoi, kyTu) {
  let soLan = 0;
  // TODO: dùng for...of duyệt qua chuoi, nếu ký tự trùng kyTu thì soLan++
  return soLan;
}

// TODO 5: Viết hàm `tongCacKhoa(obj)` trả về tổng giá trị của TẤT CẢ thuộc tính
//   trong object (dùng `for...in`). Ví dụ: tongCacKhoa({a: 1, b: 2, c: 3}) => 6
function tongCacKhoa(obj) {
  let tong = 0;
  // TODO: dùng for...in duyệt qua obj, cộng dồn obj[khoa] vào tong
  return tong;
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 05: VÒNG LẶP\n");

  check("tongTu1DenN(5) = 15", tongTu1DenN(5), 15);
  check("tongTu1DenN(10) = 55", tongTu1DenN(10), 55);

  check("giaiThua(4) = 24", giaiThua(4), 24);
  check("giaiThua(0) = 1", giaiThua(0), 1);

  check("laySoChan(10) = [2,4,6,8,10]", laySoChan(10), [2, 4, 6, 8, 10]);

  check("demKyTu('banana', 'a') = 3", demKyTu("banana", "a"), 3);

  check("tongCacKhoa({a:1,b:2,c:3}) = 6", tongCacKhoa({ a: 1, b: 2, c: 3 }), 6);

  summary();
}

chayKiemTra();

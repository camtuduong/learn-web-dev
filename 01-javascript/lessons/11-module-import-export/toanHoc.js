// Module cung cấp các hàm toán học cơ bản.
// Đây là ví dụ cho NAMED EXPORT — mỗi hàm được export riêng bằng tên của nó,
// nơi khác import bằng đúng tên đó, đặt trong dấu { }.

export function cong(a, b) {
  return a + b;
}

export function tru(a, b) {
  return a - b;
}

export function nhan(a, b) {
  return a * b;
}

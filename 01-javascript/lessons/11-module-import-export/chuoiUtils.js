// Module BẠN CẦN HOÀN THIỆN — tìm chữ TODO bên dưới.
// ------------------------------------------------------------
// Vì sao file này tồn tại riêng?
//   Nó minh hoạ việc MỘT FILE .js CŨNG CÓ THỂ LÀ NƠI CUNG CẤP (export)
//   chức năng cho file khác dùng — giống hệt cách các file trong
//   utils/ của fastchat-backend (ví dụ normalizeText.js) export hàm
//   để các controller khác import và tái sử dụng, thay vì viết lặp
//   lại logic ở nhiều nơi.
// ------------------------------------------------------------

// TODO 1: Viết hàm `vietHoaChuCaiDau(chuoi)` viết hoa CHỮ CÁI ĐẦU TIÊN,
//   giữ nguyên phần còn lại. Ví dụ: "xin chào" => "Xin chào"
export function vietHoaChuCaiDau(chuoi) {
  // TODO: viết code ở đây
  // Gợi ý: chuoi.charAt(0).toUpperCase() + chuoi.slice(1)
}

// TODO 2: Viết hàm `daoNguocChuoi(chuoi)` đảo ngược 1 chuỗi.
//   Ví dụ: "abc" => "cba"
export function daoNguocChuoi(chuoi) {
  // TODO: viết code ở đây
  // Gợi ý: dùng chuoi.split("").reverse().join("")
}

// Module cấu hình — ví dụ trộn DEFAULT EXPORT và NAMED EXPORT trong cùng 1 file.
// - `export default` : mỗi file chỉ có TỐI ĐA 1 default export, khi import có
//   thể đặt tên tuỳ ý (không cần trùng tên gốc, không cần dấu { }).
// - `export const ...` : named export, import phải dùng đúng tên, trong { }.

export const PHIEN_BAN = "1.0.0";

const cauHinhMacDinh = {
  tenApp: "FastChat Học Tập",
  ngonNgu: "vi",
};

export default cauHinhMacDinh;

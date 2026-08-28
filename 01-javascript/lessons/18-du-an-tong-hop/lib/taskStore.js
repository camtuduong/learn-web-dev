// Module kho lưu trữ file JSON — BẠN CẦN HOÀN THIỆN
// Hợp đồng: doc() trả Promise<Task[]>, ghi(list) trả Promise<void>.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

// TODO 1: Viết `taoKhoLuuTru(duongDan)` trả về object có 2 async method:
//   - doc(): đọc file JSON bằng readFile(duongDan, "utf8"), JSON.parse và trả mảng.
//     Nếu file chưa tồn tại (error.code === "ENOENT") thì trả [];
//     lỗi khác phải throw tiếp, không được nuốt.
//   - ghi(danhSach): tạo thư mục cha bằng mkdir(path.dirname(duongDan), {recursive:true}),
//     sau đó ghi JSON.stringify(danhSach, null, 2) vào file bằng writeFile.
export function taoKhoLuuTru(duongDan) {
  async function doc() {
    // TODO: đọc + parse; bắt riêng ENOENT
    return [];
  }

  async function ghi(danhSach) {
    // TODO: mkdir thư mục cha rồi writeFile UTF-8
  }

  return { doc, ghi };
}

// ĐÁP ÁN — Module kho lưu trữ file JSON

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export function taoKhoLuuTru(duongDan) {
  async function doc() {
    try {
      const noiDung = await readFile(duongDan, "utf8");
      const danhSach = JSON.parse(noiDung);
      if (!Array.isArray(danhSach))
        throw new TypeError("Dữ liệu phải là một mảng");
      return danhSach;
    } catch (loi) {
      if (loi.code === "ENOENT") return [];
      throw new Error(`Không thể đọc kho dữ liệu: ${loi.message}`, {
        cause: loi,
      });
    }
  }

  async function ghi(danhSach) {
    await mkdir(path.dirname(duongDan), { recursive: true });
    await writeFile(duongDan, `${JSON.stringify(danhSach, null, 2)}\n`, "utf8");
  }

  return { doc, ghi };
}

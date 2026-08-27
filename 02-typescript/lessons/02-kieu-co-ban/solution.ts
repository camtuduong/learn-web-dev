// ĐÁP ÁN — Bài 02: Kiểu cơ bản (Basic Types)
// Xem file lesson.ts để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

const hoTen: string = "Đường";
const namSinh: number = 2000;
const diemThi: number[] = [8, 9, 10];

function tinhDiemTrungBinh(diem: number[]): number {
  const tong = diem.reduce((tong, so) => tong + so, 0);
  return tong / diem.length;
}

function moTaGiaTri(gt: unknown): string {
  if (typeof gt === "string") {
    return `Chuỗi: ${gt}`;
  }
  if (typeof gt === "number") {
    return `Số: ${gt}`;
  }
  return "Không rõ kiểu";
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 02: KIỂU CƠ BẢN\n");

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

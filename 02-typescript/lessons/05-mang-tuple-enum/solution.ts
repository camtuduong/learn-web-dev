// ĐÁP ÁN — Bài 05: Mảng, Tuple, Enum
// Xem file lesson.ts để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function taoDiem(x: number, y: number): [number, number] {
  return [x, y];
}

function khoangCachDenGoc(diem: [number, number]): number {
  const [x, y] = diem;
  return Math.sqrt(x * x + y * y);
}

function tongMangChiDoc(cacSo: readonly number[]): number {
  return cacSo.reduce((tong, so) => tong + so, 0);
}

enum MucDoUuTien {
  Thap,
  TrungBinh,
  Cao,
}

function soSanhUuTien(a: MucDoUuTien, b: MucDoUuTien): boolean {
  return a > b;
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 05: MẢNG, TUPLE, ENUM\n");

  check("taoDiem(3, 4) trả về tuple đúng", taoDiem(3, 4), [3, 4]);
  check("khoangCachDenGoc([3, 4]) = 5", khoangCachDenGoc([3, 4]), 5);
  check("tongMangChiDoc([1,2,3,4]) = 10", tongMangChiDoc([1, 2, 3, 4]), 10);

  check("MucDoUuTien.Thap = 0", MucDoUuTien.Thap, 0);
  check("MucDoUuTien.Cao = 2", MucDoUuTien.Cao, 2);

  check(
    "soSanhUuTien(Cao, Thap) = true",
    soSanhUuTien(MucDoUuTien.Cao, MucDoUuTien.Thap),
    true,
  );
  check(
    "soSanhUuTien(Thap, Cao) = false",
    soSanhUuTien(MucDoUuTien.Thap, MucDoUuTien.Cao),
    false,
  );

  summary();
}

chayKiemTra();

// ĐÁP ÁN — Bài 04: Hàm (Functions) trong TypeScript
// Xem file lesson.ts để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function nhanBa(n: number): number {
  return n * 3;
}

function taoDiaChi(duong: string, thanhPho?: string): string {
  if (thanhPho === undefined) return duong;
  return `${duong}, ${thanhPho}`;
}

function tinhTrungBinh(...cacSo: number[]): number {
  const tong = cacSo.reduce((tong, so) => tong + so, 0);
  return tong / cacSo.length;
}

type BoLoc = (n: number) => boolean;
function locMang(arr: number[], boLoc: BoLoc): number[] {
  return arr.filter(boLoc);
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 04: HÀM (FUNCTIONS)\n");

  check("nhanBa(5) = 15", nhanBa(5), 15);
  check("nhanBa(-2) = -6", nhanBa(-2), -6);

  check("taoDiaChi không có thành phố", taoDiaChi("123 Lê Lợi"), "123 Lê Lợi");
  check(
    "taoDiaChi có thành phố",
    taoDiaChi("123 Lê Lợi", "Đà Nẵng"),
    "123 Lê Lợi, Đà Nẵng",
  );

  check("tinhTrungBinh(2, 4, 6) = 4", tinhTrungBinh(2, 4, 6), 4);
  check("tinhTrungBinh(10) = 10", tinhTrungBinh(10), 10);

  check(
    "locMang lọc số chẵn",
    locMang([1, 2, 3, 4, 5, 6], (n) => n % 2 === 0),
    [2, 4, 6],
  );

  summary();
}

chayKiemTra();

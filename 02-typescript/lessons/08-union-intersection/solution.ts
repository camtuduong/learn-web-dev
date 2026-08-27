// ĐÁP ÁN — Bài 08: Union và Intersection Type
// Xem file lesson.ts để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

type MauSac = "đỏ" | "xanh" | "tím";

function maHexCuaMau(mau: MauSac): string {
  switch (mau) {
    case "đỏ":
      return "#FF0000";
    case "xanh":
      return "#0000FF";
    case "tím":
      return "#800080";
  }
}

type KetQuaTinhToan =
  | { thanhCong: true; ketQua: number }
  | { thanhCong: false; loiSai: string };

function chia(a: number, b: number): KetQuaTinhToan {
  if (b === 0) {
    return { thanhCong: false, loiSai: "Không thể chia cho 0" };
  }
  return { thanhCong: true, ketQua: a / b };
}

interface CoBanNguoiDung {
  ten: string;
  email: string;
}
interface QuyenNguoiDung {
  vaiTro: "admin" | "user";
  coTheSua: boolean;
}
type NguoiDungDayDu = CoBanNguoiDung & QuyenNguoiDung;

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 08: UNION VÀ INTERSECTION TYPE\n");

  check("maHexCuaMau('đỏ')", maHexCuaMau("đỏ"), "#FF0000");
  check("maHexCuaMau('xanh')", maHexCuaMau("xanh"), "#0000FF");
  check("maHexCuaMau('tím')", maHexCuaMau("tím"), "#800080");

  const ok = chia(10, 2);
  check("chia(10,2) thanhCong = true", ok.thanhCong, true);
  check("chia(10,2) ketQua = 5", ok.thanhCong ? ok.ketQua : -1, 5);

  const loi = chia(5, 0);
  check("chia(5,0) thanhCong = false", loi.thanhCong, false);
  check(
    "chia(5,0) loiSai",
    !loi.thanhCong ? loi.loiSai : "",
    "Không thể chia cho 0",
  );

  const admin: NguoiDungDayDu = {
    ten: "An",
    email: "an@x.com",
    vaiTro: "admin",
    coTheSua: true,
  };
  check("NguoiDungDayDu có ten", admin.ten, "An");
  check("NguoiDungDayDu có vaiTro", admin.vaiTro, "admin");

  summary();
}

chayKiemTra();

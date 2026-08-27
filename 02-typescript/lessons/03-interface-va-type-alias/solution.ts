// ĐÁP ÁN — Bài 03: Interface và Type Alias
// Xem file lesson.ts để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

interface SanPham {
  readonly id: number;
  ten: string;
  gia: number;
  moTa?: string;
}

function taoSanPham(id: number, ten: string, gia: number): SanPham {
  return { id, ten, gia };
}

function apDungGiamGia(sp: SanPham, phanTramGiam: number): SanPham {
  return { ...sp, gia: sp.gia * (1 - phanTramGiam / 100) };
}

type KichThuoc = {
  rong: number;
  cao: number;
};
function tinhDienTich(kt: KichThuoc): number {
  return kt.rong * kt.cao;
}

interface SanPhamGiamGia extends SanPham {
  phanTramGiam: number;
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 03: INTERFACE VÀ TYPE ALIAS\n");

  const sp = taoSanPham(1, "Bàn phím", 500000);
  check("taoSanPham trả về đúng id", sp.id, 1);
  check("taoSanPham trả về đúng tên", sp.ten, "Bàn phím");
  check("taoSanPham trả về đúng giá", sp.gia, 500000);

  const spGiamGia = apDungGiamGia(sp, 20);
  check("apDungGiamGia: giá giảm đúng 20%", spGiamGia.gia, 400000);
  check("apDungGiamGia KHÔNG sửa object gốc", sp.gia, 500000);

  check(
    "tinhDienTich({rong: 4, cao: 5}) = 20",
    tinhDienTich({ rong: 4, cao: 5 }),
    20,
  );

  const spgg: SanPhamGiamGia = {
    id: 2,
    ten: "Chuột",
    gia: 200000,
    phanTramGiam: 10,
  };
  check("SanPhamGiamGia có đủ thuộc tính kế thừa", spgg.ten, "Chuột");
  check("SanPhamGiamGia có thuộc tính riêng", spgg.phanTramGiam, 10);

  summary();
}

chayKiemTra();

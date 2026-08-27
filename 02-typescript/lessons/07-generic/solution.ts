// ĐÁP ÁN — Bài 07: Generic (Kiểu tổng quát)
// Xem file lesson.ts để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function daoChuieu<T>(arr: T[]): T[] {
  return [...arr].reverse();
}

function timPhanTu<T>(arr: T[], dieuKien: (item: T) => boolean): T | undefined {
  return arr.find(dieuKien);
}

function tongCacThuocTinh<T extends { gia: number }>(arr: T[]): number {
  return arr.reduce((tong, item) => tong + item.gia, 0);
}

interface KetQuaApi<T> {
  thanhCong: boolean;
  duLieu: T;
}
function taoKetQuaThanhCong<T>(duLieu: T): KetQuaApi<T> {
  return { thanhCong: true, duLieu };
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 07: GENERIC\n");

  check("daoChuieu([1,2,3]) = [3,2,1]", daoChuieu([1, 2, 3]), [3, 2, 1]);
  check("daoChuieu(['a','b']) = ['b','a']", daoChuieu(["a", "b"]), ["b", "a"]);
  const goc = [1, 2, 3];
  daoChuieu(goc);
  check("daoChuieu KHÔNG sửa mảng gốc", goc, [1, 2, 3]);

  check(
    "timPhanTu tìm số > 3",
    timPhanTu([1, 2, 3, 4, 5], (n) => n > 3),
    4,
  );
  check(
    "timPhanTu không tìm thấy trả undefined",
    timPhanTu([1, 2], (n) => n > 10),
    undefined,
  );

  const dsSanPham = [
    { ten: "A", gia: 100 },
    { ten: "B", gia: 200 },
    { ten: "C", gia: 50 },
  ];
  check("tongCacThuocTinh = 350", tongCacThuocTinh(dsSanPham), 350);

  const ketQua = taoKetQuaThanhCong({ ten: "An", tuoi: 20 });
  check("KetQuaApi.thanhCong = true", ketQua.thanhCong, true);
  check("KetQuaApi.duLieu.ten = 'An'", ketQua.duLieu.ten, "An");

  summary();
}

chayKiemTra();

// ĐÁP ÁN — Bài 14: Lập trình hàm và Immutability
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function tinhTienSauThue(gia, thue = 0.1) {
  return Number((gia * (1 + thue)).toFixed(2));
}

function taoBoLocTheoKhoa(khoa, giaTri) {
  return (doiTuong) => doiTuong[khoa] === giaTri;
}

function curry3(ham) {
  return (giaTriA) => (giaTriB) => (giaTriC) => ham(giaTriA, giaTriB, giaTriC);
}

function compose(...cacHam) {
  return (giaTriBanDau) =>
    cacHam.reduceRight((giaTri, ham) => ham(giaTri), giaTriBanDau);
}

function capNhatNguoiDung(nguoiDung, patch) {
  return { ...nguoiDung, ...patch };
}

function capNhatThanhPho(nguoiDung, thanhPhoMoi) {
  return {
    ...nguoiDung,
    diaChi: { ...nguoiDung.diaChi, thanhPho: thanhPhoMoi },
  };
}

function nhomTheo(arr, khoa) {
  return arr.reduce((cacNhom, phanTu) => {
    const giaTriNhom = phanTu[khoa];
    if (!cacNhom[giaTriNhom]) cacNhom[giaTriNhom] = [];
    cacNhom[giaTriNhom].push(phanTu);
    return cacNhom;
  }, {});
}

function memoize(ham) {
  const cache = new Map();
  return (giaTri) => {
    if (!cache.has(giaTri)) cache.set(giaTri, ham(giaTri));
    return cache.get(giaTri);
  };
}

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 14: LẬP TRÌNH HÀM VÀ IMMUTABILITY\n");

  check("tinhTienSauThue(100, 0.1) = 110", tinhTienSauThue(100, 0.1), 110);
  check("tinhTienSauThue(200) = 220", tinhTienSauThue(200), 220);

  const laAdmin = taoBoLocTheoKhoa("vaiTro", "admin");
  check(
    "predicate closure nhận ra admin",
    laAdmin({ ten: "An", vaiTro: "admin" }),
    true,
  );
  check(
    "predicate closure loại user",
    laAdmin({ ten: "Bình", vaiTro: "user" }),
    false,
  );

  const congCurried = curry3((a, b, c) => a + b + c);
  check("curry3(1)(2)(3) = 6", congCurried(1)(2)(3), 6);

  const uppercase = (chuoi) => chuoi.toUpperCase();
  const themDauCham = (chuoi) => `${chuoi}!`;
  check(
    "compose chạy phải -> trái",
    compose(themDauCham, uppercase)("hello"),
    "HELLO!",
  );

  const goc = { ten: "An", tuoi: 20 };
  const daCapNhat = capNhatNguoiDung(goc, { tuoi: 21 });
  check("capNhatNguoiDung có tuổi mới", daCapNhat, { ten: "An", tuoi: 21 });
  check("capNhatNguoiDung không sửa gốc", goc, { ten: "An", tuoi: 20 });

  const gocLong = {
    ten: "An",
    diaChi: { thanhPho: "Hà Nội", maBuuDien: "100000" },
  };
  const capNhatLong = capNhatThanhPho(gocLong, "Huế");
  check("capNhatThanhPho đổi thành phố", capNhatLong.diaChi.thanhPho, "Huế");
  check(
    "capNhatThanhPho giữ mã bưu điện",
    capNhatLong.diaChi.maBuuDien,
    "100000",
  );
  check(
    "capNhatThanhPho không sửa object gốc",
    gocLong.diaChi.thanhPho,
    "Hà Nội",
  );

  const nhom = nhomTheo(
    [
      { nhom: "a", x: 1 },
      { nhom: "b", x: 2 },
      { nhom: "a", x: 3 },
    ],
    "nhom",
  );
  check("nhomTheo nhóm a có 2 phần tử", nhom.a.length, 2);
  check("nhomTheo nhóm b có 1 phần tử", nhom.b.length, 1);

  let soLanTinh = 0;
  const hamTon = memoize((so) => {
    soLanTinh += 1;
    return so * so;
  });
  check("memoize lần đầu = 25", hamTon(5), 25);
  check("memoize lần hai vẫn = 25", hamTon(5), 25);
  check("memoize chỉ tính thật 1 lần", soLanTinh, 1);

  summary();
}

chayKiemTra();

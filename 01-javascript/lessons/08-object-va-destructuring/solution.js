// ĐÁP ÁN — Bài 08: Object và Destructuring
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function taoNguoiDung(ten, tuoi) {
  return { ten, tuoi };
}

function layTenVaTuoi({ ten, tuoi }) {
  return `${ten} - ${tuoi} tuổi`;
}

function capNhatTuoi(nguoiDung, tuoiMoi) {
  return { ...nguoiDung, tuoi: tuoiMoi };
}

function layThanhPho(nguoiDung) {
  return nguoiDung?.diaChi?.thanhPho ?? "Chưa cập nhật";
}

function demSoThuocTinh(obj) {
  return Object.keys(obj).length;
}

function layDanhSachGiaTri(obj) {
  return Object.values(obj);
}

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 08: OBJECT VÀ DESTRUCTURING\n");

  check("taoNguoiDung('An', 20)", taoNguoiDung("An", 20), {
    ten: "An",
    tuoi: 20,
  });

  check(
    "layTenVaTuoi({ten:'Chi',tuoi:19})",
    layTenVaTuoi({ ten: "Chi", tuoi: 19 }),
    "Chi - 19 tuổi",
  );

  const goc = { ten: "An", tuoi: 20 };
  const capNhat = capNhatTuoi(goc, 25);
  check("capNhatTuoi trả về object mới với tuổi 25", capNhat, {
    ten: "An",
    tuoi: 25,
  });
  check("capNhatTuoi KHÔNG sửa object gốc", goc, { ten: "An", tuoi: 20 });

  check(
    "layThanhPho có địa chỉ",
    layThanhPho({ ten: "An", diaChi: { thanhPho: "Đà Nẵng" } }),
    "Đà Nẵng",
  );
  check(
    "layThanhPho KHÔNG có địa chỉ",
    layThanhPho({ ten: "Bình" }),
    "Chưa cập nhật",
  );

  check(
    "demSoThuocTinh({a:1,b:2,c:3}) = 3",
    demSoThuocTinh({ a: 1, b: 2, c: 3 }),
    3,
  );
  check(
    "layDanhSachGiaTri({a:1,b:2}) = [1,2]",
    layDanhSachGiaTri({ a: 1, b: 2 }),
    [1, 2],
  );

  summary();
}

chayKiemTra();

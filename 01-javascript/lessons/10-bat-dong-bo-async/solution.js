// ĐÁP ÁN — Bài 10: Bất đồng bộ (Asynchronous JavaScript)
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function goiAPIGiaLap(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error("id không hợp lệ"));
        return;
      }
      resolve({ id, ten: `Người dùng #${id}` });
    }, 50);
  });
}

function chiaSo(a, b) {
  return new Promise((resolve, reject) => {
    if (b === 0) {
      reject(new Error("Không thể chia cho 0"));
      return;
    }
    resolve(a / b);
  });
}

function nhanDoiSauMotChut(n) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(n * 2), 50);
  });
}

async function layThongTinNguoiDung(id) {
  const nguoiDung = await goiAPIGiaLap(id);
  return `Xin chào, ${nguoiDung.ten}!`;
}

async function tongNhieuNguoiDung(ids) {
  const dsNguoiDung = await Promise.all(ids.map((id) => goiAPIGiaLap(id)));
  return dsNguoiDung.reduce((tong, nguoiDung) => tong + nguoiDung.id, 0);
}

async function chiaAnToan(a, b) {
  try {
    return await chiaSo(a, b);
  } catch (loi) {
    return `Lỗi: ${loi.message}`;
  }
}

async function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 10: BẤT ĐỒNG BỘ (ASYNC)\n");

  check("nhanDoiSauMotChut(5) resolve 10", await nhanDoiSauMotChut(5), 10);

  check(
    "layThongTinNguoiDung(1)",
    await layThongTinNguoiDung(1),
    "Xin chào, Người dùng #1!",
  );

  check(
    "tongNhieuNguoiDung([1,2,3]) = 6 (1+2+3)",
    await tongNhieuNguoiDung([1, 2, 3]),
    6,
  );

  check("chiaAnToan(10, 2) = 5", await chiaAnToan(10, 2), 5);
  check(
    "chiaAnToan(10, 0) báo lỗi",
    await chiaAnToan(10, 0),
    "Lỗi: Không thể chia cho 0",
  );

  summary();
}

await chayKiemTra();

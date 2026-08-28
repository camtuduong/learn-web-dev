// ĐÁP ÁN — Bài 15: Event Loop, Promise Combinators và Concurrency
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function cho(ms, giaTri) {
  return new Promise((resolve) => setTimeout(() => resolve(giaTri), ms));
}

async function layDuLieuSongSong(danhSachId, hamGoi) {
  return Promise.all(danhSachId.map((id) => hamGoi(id)));
}

async function layKetQuaDauTien(cacTacVu) {
  try {
    return await Promise.any(cacTacVu);
  } catch {
    return "Tất cả tác vụ đều thất bại";
  }
}

async function thuLai(hanhDong, soLanThu, treMs = 0) {
  let loiCuoi;
  for (let lanThu = 1; lanThu <= soLanThu; lanThu++) {
    try {
      return await hanhDong();
    } catch (loi) {
      loiCuoi = loi;
      if (lanThu < soLanThu && treMs > 0) await cho(treMs);
    }
  }
  throw loiCuoi;
}

function coTimeout(promise, timeoutMs) {
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Quá thời gian")), timeoutMs);
  });
  return Promise.race([promise, timeoutPromise]);
}

async function mapTuanTu(arr, hamAsync) {
  const ketQua = [];
  for (const phanTu of arr) {
    ketQua.push(await hamAsync(phanTu));
  }
  return ketQua;
}

async function mapGioiHan(arr, hamAsync, gioiHan) {
  const ketQua = [];
  for (let batDau = 0; batDau < arr.length; batDau += gioiHan) {
    const batch = arr.slice(batDau, batDau + gioiHan);
    ketQua.push(
      ...(await Promise.all(batch.map((phanTu) => hamAsync(phanTu)))),
    );
  }
  return ketQua;
}

function* demDen(n) {
  for (let so = 1; so <= n; so++) yield so;
}

async function thuThapThanhCong(cacPromise) {
  const ketQua = await Promise.allSettled(cacPromise);
  return ketQua
    .filter((item) => item.status === "fulfilled")
    .map((item) => item.value);
}

async function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 15: EVENT LOOP VÀ CONCURRENCY\n");

  const ketQuaSongSong = await layDuLieuSongSong([1, 2, 3], (id) =>
    cho(5, id * 10),
  );
  check("layDuLieuSongSong giữ đúng thứ tự", ketQuaSongSong, [10, 20, 30]);

  const ketQuaDau = await layKetQuaDauTien([
    Promise.reject(new Error("server 1 lỗi")),
    cho(5, "server 2 OK"),
    cho(20, "server 3 OK"),
  ]);
  check("Promise.any lấy thành công đầu tiên", ketQuaDau, "server 2 OK");
  check(
    "Promise.any khi tất cả lỗi trả thông báo rõ ràng",
    await layKetQuaDauTien([
      Promise.reject(new Error("a")),
      Promise.reject(new Error("b")),
    ]),
    "Tất cả tác vụ đều thất bại",
  );

  let soLanGoi = 0;
  const ketQuaRetry = await thuLai(async () => {
    soLanGoi += 1;
    if (soLanGoi < 3) throw new Error("thử lại");
    return "thành công";
  }, 3);
  check("thuLai thành công ở lần thứ 3", ketQuaRetry, "thành công");
  check("thuLai đã gọi đúng 3 lần", soLanGoi, 3);

  check(
    "coTimeout cho phép promise nhanh",
    await coTimeout(cho(1, "nhanh"), 50),
    "nhanh",
  );
  let timeoutDaBat = false;
  try {
    await coTimeout(cho(30, "chậm"), 1);
  } catch (loi) {
    timeoutDaBat = loi.message === "Quá thời gian";
  }
  check("coTimeout chặn promise chậm", timeoutDaBat, true);

  check(
    "mapTuanTu trả đúng kết quả",
    await mapTuanTu([1, 2, 3], async (so) => so * 2),
    [2, 4, 6],
  );
  check(
    "mapGioiHan trả đủ và đúng thứ tự",
    await mapGioiHan([1, 2, 3, 4, 5], async (so) => so * 3, 2),
    [3, 6, 9, 12, 15],
  );
  check("generator demDen(4)", [...demDen(4)], [1, 2, 3, 4]);

  const daThanhCong = await thuThapThanhCong([
    Promise.resolve("A"),
    Promise.reject(new Error("B lỗi")),
    Promise.resolve("C"),
  ]);
  check("allSettled chỉ thu thập fulfilled", daThanhCong, ["A", "C"]);

  summary();
}

await chayKiemTra();

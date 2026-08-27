// ============================================================
// Bài 10: Bất đồng bộ (Asynchronous JavaScript)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   JS chạy trên MỘT luồng duy nhất (single-threaded): nếu một
//   tác vụ (gọi API, đọc file, đợi 3 giây...) "chặn" luồng đó,
//   toàn bộ trang web sẽ bị đứng hình. Vì vậy JS xử lý các tác vụ
//   lâu bằng cơ chế BẤT ĐỒNG BỘ — "giao việc rồi làm việc khác,
//   xong thì quay lại". Cách biểu diễn việc này đã tiến hoá qua 3
//   giai đoạn lịch sử:
//     1. Callback (từ đầu): truyền 1 hàm để gọi lại khi xong việc
//        -> dễ dẫn đến "callback hell" (hàm lồng hàm sâu hoắm).
//     2. Promise (ES6/2015): đại diện cho "một giá trị sẽ có trong
//        tương lai", cho phép nối chuỗi bằng .then()/.catch() thay
//        vì lồng nhau.
//     3. async/await (ES2017): cú pháp đường trên Promise, giúp
//        code bất đồng bộ ĐỌC GIỐNG NHƯ code đồng bộ bình thường.
//   Đây là kiến thức BẮT BUỘC phải vững trước khi học React, vì
//   gọi API lấy dữ liệu (như trong fastchat-backend/fastchat-frontend)
//   luôn dùng async/await bên trong `useEffect`.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) Callback - cách cổ điển nhất
function noiSauMotLat(ten, callback) {
  setTimeout(() => {
    callback(`Xin chào, ${ten}!`);
  }, 100);
}
noiSauMotLat("An", (ketQua) => console.log("Callback:", ketQua));

// (b) Promise - có 3 trạng thái: pending (đang chờ), fulfilled (thành công),
// rejected (thất bại). Tạo bằng `new Promise((resolve, reject) => {...})`
function noiSauMotLatPromise(ten) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Xin chào, ${ten}! (từ Promise)`);
    }, 100);
  });
}
noiSauMotLatPromise("Bình")
  .then((ketQua) => console.log("Promise .then:", ketQua))
  .catch((loi) => console.log("Lỗi:", loi));

// (c) async/await - "đọc như code đồng bộ" nhưng vẫn bất đồng bộ bên dưới.
// Một hàm `async` LUÔN trả về 1 Promise. `await` tạm dừng hàm cho tới khi
// Promise đó xong, chỉ dùng được BÊN TRONG hàm async.
async function chaoBangAsync(ten) {
  const ketQua = await noiSauMotLatPromise(ten);
  console.log("async/await:", ketQua);
  return ketQua;
}
await chaoBangAsync("Chi");

// (d) Xử lý lỗi với async/await dùng try/catch (thay vì .catch())
async function chaoAnToan(ten) {
  try {
    if (!ten) throw new Error("Thiếu tên!");
    return await noiSauMotLatPromise(ten);
  } catch (loi) {
    return `Lỗi: ${loi.message}`;
  }
}
console.log(await chaoAnToan("")); // "Lỗi: Thiếu tên!"

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// --- Các hàm giả lập "gọi API" đã viết sẵn cho bạn dùng lại (không cần sửa) ---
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
// --------------------------------------------------------------------------

// TODO 1: Viết hàm `nhanDoiSauMotChut(n)` trả về 1 Promise, dùng setTimeout
//   để sau ~50ms thì resolve() với giá trị n * 2
function nhanDoiSauMotChut(n) {
  // TODO: return new Promise((resolve) => { setTimeout(...) })
}

// TODO 2: Viết hàm ASYNC `layThongTinNguoiDung(id)` gọi `goiAPIGiaLap(id)`
//   bằng await, rồi trả về chuỗi `"Xin chào, <ten của người dùng>!"`
async function layThongTinNguoiDung(id) {
  // TODO: const nguoiDung = await goiAPIGiaLap(id); return `Xin chào, ${...}!`
}

// TODO 3: Viết hàm ASYNC `tongNhieuNguoiDung(ids)` nhận 1 mảng id, dùng
//   Promise.all() để gọi goiAPIGiaLap cho TẤT CẢ id CÙNG LÚC (song song,
//   nhanh hơn nhiều so với gọi tuần tự từng cái), rồi trả về TỔNG các `id`
//   của các người dùng nhận được.
//   Gợi ý: const dsNguoiDung = await Promise.all(ids.map(id => goiAPIGiaLap(id)));
async function tongNhieuNguoiDung(ids) {
  // TODO: viết code ở đây
}

// TODO 4: Viết hàm ASYNC `chiaAnToan(a, b)` gọi `chiaSo(a, b)` bên trong
//   try/catch: nếu thành công trả về kết quả (số), nếu lỗi trả về chuỗi
//   `"Lỗi: <thông báo lỗi>"` (dùng loi.message)
async function chiaAnToan(a, b) {
  // TODO: viết code try/catch ở đây
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
async function chayKiemTra() {
  console.log("📚 BÀI 10: BẤT ĐỒNG BỘ (ASYNC)\n");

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

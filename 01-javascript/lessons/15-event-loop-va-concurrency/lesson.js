// ============================================================
// Bài 15: Event Loop, Promise Combinators và Concurrency
// ------------------------------------------------------------
// 📖 Node/Browser JavaScript có một call stack chính, nhưng vẫn
//   xử lý I/O bất đồng bộ nhờ event loop. Thứ tự cần nhớ:
//
//   1. Synchronous code chạy hết trên call stack.
//   2. Microtask queue chạy trước: Promise.then/catch/finally,
//      queueMicrotask, phần tiếp tục sau await.
//   3. Macrotask queue mới chạy: setTimeout, setInterval, I/O...
//   Vì vậy output của đoạn này là A, D, C, B:
//     console.log("A");
//     setTimeout(() => console.log("B"), 0);
//     Promise.resolve().then(() => console.log("C"));
//     console.log("D");
//
//   Promise combinators quyết định nhiều tác vụ chạy thế nào:
//   - Promise.all: song song, fail-fast; 1 reject => cả nhóm reject.
//   - Promise.allSettled: chờ tất cả, lấy cả fulfilled và rejected.
//   - Promise.race: kết quả đầu tiên settle (thành công hoặc lỗi).
//   - Promise.any: thành công đầu tiên; chỉ reject khi TẤT CẢ reject.
//
//   "Concurrency" không phải tạo thêm thread; đó là cho nhiều I/O
//   cùng tiến triển. Nhưng gọi 10.000 API cùng lúc có thể làm sập
//   server. Ta cần retry, timeout và giới hạn số task chạy song song.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Quan sát thứ tự Event Loop
// ------------------------------------------------------------
console.log("A: synchronous bắt đầu");
setTimeout(() => console.log("B: macrotask"), 0);
queueMicrotask(() => console.log("C: microtask"));
Promise.resolve().then(() => console.log("D: Promise microtask"));
console.log("E: synchronous kết thúc");
// Thứ tự: A, E, C, D, B. Microtask chạy trước timer macrotask.

// Helper giả lập I/O, đã viết sẵn
function cho(ms, giaTri) {
  return new Promise((resolve) => setTimeout(() => resolve(giaTri), ms));
}

// ------------------------------------------------------------
// 2. Bài tập
// ------------------------------------------------------------

// TODO 1: Viết async function `layDuLieuSongSong(danhSachId, hamGoi)`:
//   - danhSachId là mảng id
//   - hamGoi là async function nhận id và trả Promise
//   - gọi tất cả cùng lúc bằng Promise.all(danhSachId.map(hamGoi))
//   - trả về mảng kết quả theo đúng thứ tự id ban đầu
async function layDuLieuSongSong(danhSachId, hamGoi) {
  // TODO: return Promise.all(danhSachId.map((id) => hamGoi(id)))
  return [];
}

// TODO 2: Viết async function `layKetQuaDauTien(cacTacVu)` dùng Promise.any()
//   để trả về kết quả thành công đầu tiên. Nếu tất cả thất bại, trả về
//   chuỗi "Tất cả tác vụ đều thất bại" thay vì ném lỗi.
async function layKetQuaDauTien(cacTacVu) {
  // TODO: try { return await Promise.any(cacTacVu); } catch { return "..."; }
  await Promise.allSettled(cacTacVu);
  return "";
}

// TODO 3: Viết async function `thuLai(hanhDong, soLanThu, treMs = 0)`:
//   chạy hành động tối đa soLanThu lần; nếu thành công return kết quả;
//   nếu lần cuối vẫn lỗi thì ném lại lỗi cuối cùng.
//   Chờ treMs giữa các lần thử (dùng await cho( treMs, ... )).
async function thuLai(hanhDong, soLanThu, treMs = 0) {
  // TODO: dùng vòng lặp + try/catch, không nuốt lỗi ở lần cuối
  return undefined;
}

// TODO 4: Viết `coTimeout(promise, timeoutMs)` trả về Promise:
//   - resolve/reject theo promise gốc nếu nó xong trước timeout
//   - reject Error("Quá thời gian") nếu timeout chạy trước
//   Gợi ý: Promise.race([promise, new Promise((_, reject) => setTimeout(...))])
function coTimeout(promise, timeoutMs) {
  // TODO
  return promise;
}

// TODO 5: Viết `mapTuanTu(arr, hamAsync)` chạy hamAsync lần lượt từng phần tử
//   (phần tử sau chỉ chạy khi phần tử trước xong), trả về mảng kết quả đúng thứ tự.
//   Không dùng Promise.all cho bài này.
async function mapTuanTu(arr, hamAsync) {
  // TODO: tạo kq=[], for...of + await hamAsync(item), push, return kq
  return [];
}

// TODO 6: Viết `mapGioiHan(arr, hamAsync, gioiHan)` chạy song song nhưng
//   TỐI ĐA gioiHan task một lúc. Giữ đúng thứ tự kết quả.
//   Gợi ý: chia arr thành các batch kích thước gioiHan, Promise.all từng batch.
async function mapGioiHan(arr, hamAsync, gioiHan) {
  // TODO: xử lý theo batch
  return [];
}

// TODO 7: Viết generator function `demDen(n)` yield các số từ 1 đến n.
//   Generator trả về iterator, dùng được với [...demDen(3)] => [1,2,3]
function* demDen(n) {
  // TODO: for (let so = 1; so <= n; so++) yield so;
}

// TODO 8: Viết `thuThapThanhCong(cacPromise)` dùng Promise.allSettled()
//   trả về MẢNG chỉ gồm value của các promise fulfilled, bỏ qua rejected.
async function thuThapThanhCong(cacPromise) {
  // TODO: await Promise.allSettled, filter status === "fulfilled", map value
  await Promise.allSettled(cacPromise);
  return [];
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
async function chayKiemTra() {
  console.log("\n📚 BÀI 15: EVENT LOOP VÀ CONCURRENCY\n");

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

  const tuanTu = await mapTuanTu([1, 2, 3], async (so) => so * 2);
  check("mapTuanTu trả đúng kết quả", tuanTu, [2, 4, 6]);

  const gioiHan = await mapGioiHan([1, 2, 3, 4, 5], async (so) => so * 3, 2);
  check("mapGioiHan trả đủ và đúng thứ tự", gioiHan, [3, 6, 9, 12, 15]);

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

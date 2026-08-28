// ============================================================
// Bài 17: Web APIs hiện đại và ranh giới JS/runtime
// ------------------------------------------------------------
// 📖 JavaScript là ngôn ngữ; `window`, DOM, fetch, URL, timers là
//   API do runtime (browser hoặc Node.js) cung cấp. Vì vậy cùng một
//   file JS có thể chạy được ở browser nhưng không chạy ở Node nếu
//   dùng `document`, và ngược lại Node có `process`/`fs` mà browser
//   không có. Viết code thực tế cần biết mình đang ở runtime nào.
//
//   Các Web API quan trọng:
//   - URL/URLSearchParams: parse và xây URL, không nối chuỗi query bằng tay.
//   - Intl: format số/ngày theo locale, tránh tự chèn dấu phẩy.
//   - structuredClone: deep clone được nhiều kiểu dữ liệu, khác spread chỉ copy nông.
//   - AbortController: huỷ fetch/tác vụ async khi component unmount hoặc user đổi ý.
//   - EventTarget/CustomEvent: mô hình publish/subscribe của browser.
//   - Storage pattern: localStorage chỉ lưu string, phải JSON.stringify/parse và
//     cần xử lý dữ liệu hỏng; bài này dùng memory storage để chạy được trong Node.
//
//   Node 18+ cung cấp fetch, URL, AbortController và structuredClone toàn cục.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Ví dụ đã viết sẵn
// ------------------------------------------------------------

const urlMau = new URL("https://example.com/search?q=javascript&page=2");
console.log("URL host:", urlMau.host);
console.log("URL path:", urlMau.pathname);
console.log("Query q:", urlMau.searchParams.get("q"));

const soTienMau = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
}).format(28000000);
console.log("Intl currency:", soTienMau);

const duLieuGoc = { ten: "An", diaChi: { thanhPho: "Hà Nội" } };
const banSaoSau = structuredClone(duLieuGoc);
banSaoSau.diaChi.thanhPho = "Huế";
console.log("structuredClone giữ bản gốc:", duLieuGoc.diaChi.thanhPho);

// AbortController: signal là "dây tín hiệu" để tác vụ biết nó đã bị huỷ.
function choCoTheHuyMau(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new Error("Đã huỷ"));
      return;
    }
    const timer = setTimeout(() => resolve("xong"), ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new Error("Đã huỷ"));
      },
      { once: true },
    );
  });
}
const controllerMau = new AbortController();
choCoTheHuyMau(5, controllerMau.signal).then((ketQua) =>
  console.log("Tác vụ:", ketQua),
);

// ------------------------------------------------------------
// 2. Bài tập
// ------------------------------------------------------------

// TODO 1: Viết `phanTichURL(chuoiURL)` dùng new URL() trả về:
//   { protocol, host, path, query }
//   trong đó query là object lấy từ URLSearchParams (vd q=js&page=2 -> {q:"js",page:"2"})
function phanTichURL(chuoiURL) {
  // TODO
  return { protocol: "", host: "", path: "", query: {} };
}

// TODO 2: Viết `taoQueryString(params)` dùng URLSearchParams, nhận object
//   { tuKhoa: string, trang: number, tags: string[] }, trả về query string
//   dạng "tuKhoa=js&trang=2&tags=web&tags=node" (URLSearchParams tự encode)
function taoQueryString(params) {
  // TODO: append từng tags bằng paramsSearch.append("tags", tag)
  return "";
}

// TODO 3: Viết `dinhDangUSD(soTien)` dùng Intl.NumberFormat với locale "en-US",
//   style currency, currency USD. Ví dụ 1234.5 -> "$1,234.50"
function dinhDangUSD(soTien) {
  // TODO
  return "";
}

// TODO 4: Viết `cloneVaSua(duLieu, thanhPhoMoi)` dùng structuredClone để tạo
//   bản sao sâu, sửa bản sao.diaChi.thanhPho, trả về bản sao; không sửa duLieu gốc.
function cloneVaSua(duLieu, thanhPhoMoi) {
  // TODO
  return duLieu;
}

// TODO 5: Viết `choCoTheHuy(ms, signal)` giống ví dụ trên:
//   resolve("xong") sau ms; nếu signal bị abort thì clear timer và reject Error("Đã huỷ").
function choCoTheHuy(ms, signal) {
  // TODO
  return Promise.resolve("xong");
}

// TODO 6: Viết `taoEventBus()` bằng EventTarget, trả về object:
//   - on(tenSuKien, listener): đăng ký listener nhận data ở event.detail
//   - off(tenSuKien, listener): huỷ listener
//   - emit(tenSuKien, data): phát CustomEvent với detail: data
function taoEventBus() {
  // TODO
  return { on: () => {}, off: () => {}, emit: () => {} };
}

// TODO 7: Viết `taoStorageMemory()` mô phỏng localStorage bằng Map, có:
//   setItem(key, value): lưu JSON.stringify(value)
//   getItem(key): JSON.parse giá trị, không có thì null
//   removeItem(key), clear(), length() (trả số key)
function taoStorageMemory() {
  // TODO
  return {
    setItem: () => {},
    getItem: () => null,
    removeItem: () => {},
    clear: () => {},
    length: () => 0,
  };
}

// TODO 8: Viết async `layJSON(url, fetcher = fetch)` dùng dependency injection:
//   gọi fetcher(url), nếu response.ok false thì throw Error(`HTTP ${response.status}`),
//   ngược lại return response.json(). Không gọi fetch thật trong test.
async function layJSON(url, fetcher = fetch) {
  // TODO
  return null;
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
async function chayKiemTra() {
  console.log("\n📚 BÀI 17: WEB APIs HIỆN ĐẠI\n");

  const url = phanTichURL("https://example.com/search?q=javascript&page=2");
  check("phanTichURL protocol", url.protocol, "https:");
  check("phanTichURL host", url.host, "example.com");
  check("phanTichURL path", url.path, "/search");
  check("phanTichURL query", url.query, { q: "javascript", page: "2" });

  check(
    "taoQueryString encode và giữ array",
    taoQueryString({ tuKhoa: "js cơ bản", trang: 2, tags: ["web", "node"] }),
    "tuKhoa=js+c%C6%A1+b%E1%BA%A3n&trang=2&tags=web&tags=node",
  );

  check("dinhDangUSD(1234.5)", dinhDangUSD(1234.5), "$1,234.50");
  check("dinhDangUSD(0)", dinhDangUSD(0), "$0.00");

  const goc = { ten: "An", diaChi: { thanhPho: "Hà Nội" } };
  const clone = cloneVaSua(goc, "Huế");
  check("cloneVaSua đổi bản sao", clone.diaChi.thanhPho, "Huế");
  check("cloneVaSua không sửa gốc", goc.diaChi.thanhPho, "Hà Nội");
  check("cloneVaSua tạo nested object mới", clone.diaChi === goc.diaChi, false);

  check(
    "choCoTheHuy resolve khi không abort",
    await choCoTheHuy(1, new AbortController().signal),
    "xong",
  );
  const controller = new AbortController();
  const biHuy = choCoTheHuy(30, controller.signal);
  controller.abort();
  let abortDung = false;
  try {
    await biHuy;
  } catch (loi) {
    abortDung = loi.message === "Đã huỷ";
  }
  check("choCoTheHuy reject khi abort", abortDung, true);

  const bus = taoEventBus();
  let duLieuNhan;
  const listener = (data) => {
    duLieuNhan = data;
  };
  bus.on("tin_nhan", listener);
  bus.emit("tin_nhan", { noiDung: "hello" });
  check("EventBus emit truyền detail", duLieuNhan, { noiDung: "hello" });
  bus.off("tin_nhan", listener);
  bus.emit("tin_nhan", { noiDung: "không nhận" });
  check("EventBus off huỷ listener", duLieuNhan, { noiDung: "hello" });

  const storage = taoStorageMemory();
  storage.setItem("user", { ten: "An", id: 1 });
  check("storage round-trip JSON", storage.getItem("user"), {
    ten: "An",
    id: 1,
  });
  check("storage length = 1", storage.length(), 1);
  storage.removeItem("user");
  check("storage removeItem", storage.getItem("user"), null);
  storage.setItem("a", 1);
  storage.setItem("b", 2);
  storage.clear();
  check("storage clear", storage.length(), 0);

  const fetchFake = async (urlNhan) => ({
    ok: true,
    status: 200,
    json: async () => ({ url: urlNhan, ok: true }),
  });
  check("layJSON dùng fake fetch", await layJSON("/api/users", fetchFake), {
    url: "/api/users",
    ok: true,
  });
  const fetchLoi = async () => ({
    ok: false,
    status: 503,
    json: async () => ({}),
  });
  let httpDaBat = false;
  try {
    await layJSON("/api/down", fetchLoi);
  } catch (loi) {
    httpDaBat = loi.message === "HTTP 503";
  }
  check("layJSON xử lý HTTP error", httpDaBat, true);

  summary();
}

await chayKiemTra();

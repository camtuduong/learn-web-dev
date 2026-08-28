// ĐÁP ÁN — Bài 17: Web APIs hiện đại
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function phanTichURL(chuoiURL) {
  const url = new URL(chuoiURL);
  const query = Object.fromEntries(url.searchParams.entries());
  return { protocol: url.protocol, host: url.host, path: url.pathname, query };
}

function taoQueryString(params) {
  const searchParams = new URLSearchParams();
  searchParams.set("tuKhoa", params.tuKhoa);
  searchParams.set("trang", String(params.trang));
  for (const tag of params.tags) searchParams.append("tags", tag);
  return searchParams.toString();
}

function dinhDangUSD(soTien) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(soTien);
}

function cloneVaSua(duLieu, thanhPhoMoi) {
  const banSao = structuredClone(duLieu);
  banSao.diaChi.thanhPho = thanhPhoMoi;
  return banSao;
}

function choCoTheHuy(ms, signal) {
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

function taoEventBus() {
  const target = new EventTarget();
  const wrappers = new Map();
  return {
    on(tenSuKien, listener) {
      const wrapper = (event) => listener(event.detail);
      target.addEventListener(tenSuKien, wrapper);
      if (!wrappers.has(listener)) wrappers.set(listener, new Map());
      wrappers.get(listener).set(tenSuKien, wrapper);
    },
    off(tenSuKien, listener) {
      const wrapper = wrappers.get(listener)?.get(tenSuKien);
      if (!wrapper) return;
      target.removeEventListener(tenSuKien, wrapper);
      wrappers.get(listener).delete(tenSuKien);
    },
    emit(tenSuKien, data) {
      target.dispatchEvent(new CustomEvent(tenSuKien, { detail: data }));
    },
  };
}

function taoStorageMemory() {
  const storage = new Map();
  return {
    setItem(key, value) {
      storage.set(key, JSON.stringify(value));
    },
    getItem(key) {
      const value = storage.get(key);
      return value === undefined ? null : JSON.parse(value);
    },
    removeItem(key) {
      storage.delete(key);
    },
    clear() {
      storage.clear();
    },
    length() {
      return storage.size;
    },
  };
}

async function layJSON(url, fetcher = fetch) {
  const response = await fetcher(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 17: WEB APIs HIỆN ĐẠI\n");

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
  // The exercise contract uses a listener directly; test with the same event path.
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

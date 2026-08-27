// Bài 10: Context
import { createContext, useContext, useState } from "react";
import { KiemTra } from "../../KiemTra.js";

// ---- Vấn đề Context giải quyết: Prop Drilling ----
// Nếu state ở component A, cần truyền xuống component C 3 tầng sâu,
// bạn phải đi qua B dù B không dùng — đó là "prop drilling".
// Context tạo ra 1 "kênh" chia sẻ dữ liệu qua nhiều tầng.

// ---- Ví dụ: Theme context ----
const ThemeContext = createContext<"sang" | "toi">("sang");

function NutTheme() {
  // useContext cho phép component con đọc context mà không cần nhận qua props
  const theme = useContext(ThemeContext);
  return (
    <button
      className="btn"
      style={{ background: theme === "toi" ? "#1e293b" : undefined }}
    >
      Theme hiện tại: {theme === "toi" ? "🌙 Tối" : "☀️ Sáng"}
    </button>
  );
}

function ViduyContext() {
  const [theme, setTheme] = useState<"sang" | "toi">("sang");
  return (
    <div className="demo-section">
      {/* Provider bao quanh cây component con, cung cấp giá trị */}
      <ThemeContext.Provider value={theme}>
        <NutTheme />
      </ThemeContext.Provider>
      <button
        className="btn outline"
        style={{ marginLeft: 8 }}
        onClick={() => setTheme((t) => (t === "sang" ? "toi" : "sang"))}
      >
        Toggle theme
      </button>
    </div>
  );
}

// ---- Bài tập ----

// TODO 1: Tạo context `NguoiDungContext` lưu { ten: string, vaiTro: string },
//   rồi viết component `HienThiVaiTro` dùng useContext để hiển thị
//   "Xin chào <ten>! Vai trò: <vaiTro>"
const NguoiDungContext = createContext<{ ten: string; vaiTro: string }>({
  ten: "",
  vaiTro: "",
});

function HienThiVaiTro() {
  // TODO: const { ten, vaiTro } = useContext(NguoiDungContext); return <p>...</p>
  return <p>Chưa cài đặt</p>;
}

// TODO 2: Tạo context `GioHangContext` lưu state mảng items (string[]) và hàm them(ten: string).
//   Viết component `GioHangProvider` bao quanh children.
//   Viết component `NutThemVaoGio` dùng context để thêm 1 item khi bấm.
//   Viết component `HienThiGio` dùng context để hiển thị số lượng items.

interface GioHangContextType {
  items: string[];
  them: (ten: string) => void;
}
const GioHangContext = createContext<GioHangContextType>({
  items: [],
  them: () => {},
});

function GioHangProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  // TODO: viết hàm them và bọc children trong <GioHangContext.Provider value={{ items, them }}>
  return <>{children}</>;
}

function NutThemVaoGio({ ten }: { ten: string }) {
  // TODO: const { them } = useContext(GioHangContext); return <button onClick={() => them(ten)}>...</button>
  return <button className="btn outline">Chưa cài đặt: {ten}</button>;
}

function HienThiGio() {
  // TODO: const { items } = useContext(GioHangContext); return <p>Giỏ hàng: {items.length} sản phẩm</p>
  return <p>Chưa hiển thị giỏ hàng</p>;
}

// ---- Kiểm tra ----
export function Bai10Context() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [];
    const p1 = document.querySelector("#t-vt p");
    r.push({
      mota: "HienThiVaiTro hiển thị tên và vai trò",
      ok:
        !!p1?.textContent?.includes("An") &&
        !!p1?.textContent?.includes("Admin"),
    });
    r.push({
      mota: "NutThemVaoGio + HienThiGio render được",
      ok: !!document.querySelector("#t-gio"),
    });
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 10: Context</h1>
      <p className="ly-thuyet">
        <code>createContext(gtMacDinh)</code> →{" "}
        <code>Context.Provider value={"{gt}"}</code>→{" "}
        <code>useContext(Context)</code>. Tránh prop drilling khi cần chia sẻ dữ
        liệu qua nhiều tầng component (theme, auth, giỏ hàng...).
      </p>
      <h2>Demo</h2>
      <ViduyContext />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> NguoiDungContext + HienThiVaiTro
      </p>
      <NguoiDungContext.Provider value={{ ten: "An", vaiTro: "Admin" }}>
        <div id="t-vt">
          <HienThiVaiTro />
        </div>
      </NguoiDungContext.Provider>
      <p>
        <strong>TODO 2:</strong> GioHangContext + Provider + NutThemVaoGio +
        HienThiGio
      </p>
      <GioHangProvider>
        <div id="t-gio">
          <HienThiGio />
          <NutThemVaoGio ten="Bàn phím" />
          <NutThemVaoGio ten="Chuột" />
        </div>
      </GioHangProvider>
      <button className="btn" style={{ marginTop: 8 }} onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

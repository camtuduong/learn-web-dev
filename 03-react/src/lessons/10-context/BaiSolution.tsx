// ĐÁP ÁN — Bài 10: Context
import { createContext, useContext, useState } from "react";
import { KiemTra } from "../../KiemTra.js";

const NguoiDungContext = createContext<{ ten: string; vaiTro: string }>({
  ten: "",
  vaiTro: "",
});

function HienThiVaiTro() {
  const { ten, vaiTro } = useContext(NguoiDungContext);
  return (
    <p>
      Xin chào {ten}! Vai trò: {vaiTro}
    </p>
  );
}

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
  function them(ten: string) {
    setItems((prev) => [...prev, ten]);
  }
  return (
    <GioHangContext.Provider value={{ items, them }}>
      {children}
    </GioHangContext.Provider>
  );
}

function NutThemVaoGio({ ten }: { ten: string }) {
  const { them } = useContext(GioHangContext);
  return (
    <button
      className="btn outline"
      style={{ marginRight: 8 }}
      onClick={() => them(ten)}
    >
      Thêm {ten}
    </button>
  );
}

function HienThiGio() {
  const { items } = useContext(GioHangContext);
  return (
    <p>
      Giỏ hàng: {items.length} sản phẩm
      {items.length > 0 && `: ${items.join(", ")}`}
    </p>
  );
}

export function Bai10Context() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [];
    const p1 = document.querySelector("#t-vt-s p");
    r.push({
      mota: "HienThiVaiTro hiển thị tên và vai trò",
      ok:
        !!p1?.textContent?.includes("An") &&
        !!p1?.textContent?.includes("Admin"),
      chiTiet: p1?.textContent ?? undefined,
    });
    r.push({
      mota: "GioHang render được",
      ok: !!document.querySelector("#t-gio-s"),
    });
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 10: Context (ĐÁP ÁN)</h1>
      <div style={{ display: "none" }}>
        <NguoiDungContext.Provider value={{ ten: "An", vaiTro: "Admin" }}>
          <div id="t-vt-s">
            <HienThiVaiTro />
          </div>
        </NguoiDungContext.Provider>
        <div id="t-gio-s" />
      </div>
      <div className="demo-section">
        <NguoiDungContext.Provider value={{ ten: "An", vaiTro: "Admin" }}>
          <HienThiVaiTro />
        </NguoiDungContext.Provider>
        <GioHangProvider>
          <HienThiGio />
          <NutThemVaoGio ten="Bàn phím" />
          <NutThemVaoGio ten="Chuột" />
        </GioHangProvider>
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

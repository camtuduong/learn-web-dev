// ============================================================
// Bài 04: State và sự kiện
// ------------------------------------------------------------
// 📖 Vì sao cần State?
//   Trong React, khi một biến thay đổi, giao diện KHÔNG tự cập nhật
//   trừ khi biến đó là "state" được quản lý bởi React. `useState`
//   là Hook quan trọng nhất: nó trả về [giáTrịHiênTại, hàmSetGiáTrị].
//   Khi bạn gọi hàmSet, React sẽ re-render (vẽ lại) component với
//   giá trị mới — đây là cơ chế tự động "đồng bộ state và UI" mà
//   bạn phải làm thủ công khi dùng JS thuần + DOM ở bài 12 chặng 1.
// ============================================================

import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

// ------------------------------------------------------------
// 1. Ví dụ đã viết sẵn
// ------------------------------------------------------------
function BoDemMau() {
  // [giáTrịHiệnTại, hàmThayĐổi] = useState(giáTrịBanĐầu)
  const [dem, setDem] = useState(0);

  return (
    <div className="demo-section">
      <p>
        Đã bấm: <strong>{dem}</strong> lần
      </p>
      <button className="btn" onClick={() => setDem(dem + 1)}>
        Tăng
      </button>
      <button
        className="btn outline"
        style={{ marginLeft: 8 }}
        onClick={() => setDem(0)}
      >
        Reset
      </button>
    </div>
  );
}

// ------------------------------------------------------------
// 2. Bài tập (tìm TODO)
// ------------------------------------------------------------

// TODO 1: Viết component `BatTatDen` — có 1 state `dangBat: boolean` (ban đầu false),
//   hiển thị "🌙 Tối" hoặc "☀️ Sáng" tuỳ theo state, và 1 nút "Bật/Tắt" toggle state
function BatTatDen() {
  const [dangBat, setDangBat] = useState(false);
  // TODO: return JSX với text trạng thái và nút toggle
  return (
    <div className="demo-section">
      <p>Trạng thái: Chưa cài đặt</p>
      <button className="btn" onClick={() => setDangBat(!dangBat)}>
        Bật/Tắt
      </button>
    </div>
  );
}

// TODO 2: Viết component `OhapCoBoDem` có:
//   - 1 input text (giá trị được kiểm soát bởi state `noiDung`)
//   - 1 <p> hiển thị số ký tự hiện tại: "X ký tự"
//   Khi gõ vào input, state `noiDung` phải cập nhật theo
//   (dùng event onChange={(e) => setNoiDung(e.target.value)})
function OhapCoBoDem() {
  const [noiDung, setNoiDung] = useState("");
  // TODO: return JSX
  return (
    <div className="demo-section">
      <input
        type="text"
        placeholder="Gõ gì đó..."
        value={noiDung}
        onChange={(e) => setNoiDung(e.target.value)}
      />
      <p>Chưa hiển thị số ký tự</p>
    </div>
  );
}

// TODO 3: Viết component `BinhChon` với state `lua_chon: string` (ban đầu ""),
//   3 nút lựa chọn: "Táo", "Cam", "Xoài". Khi bấm nút nào, lưu tên đó vào state
//   và hiển thị "Bạn chọn: <lựa chọn>" (hoặc "Chưa chọn" nếu chưa bấm gì)
function BinhChon() {
  const [luaChon, setLuaChon] = useState("");
  const cacLua = ["Táo", "Cam", "Xoài"];
  // TODO: return JSX
  return (
    <div className="demo-section">
      {cacLua.map((lua) => (
        <button
          key={lua}
          className="btn outline"
          style={{ marginRight: 8 }}
          onClick={() => setLuaChon(lua)}
        >
          {lua}
        </button>
      ))}
      <p>Chưa hiển thị lựa chọn</p>
    </div>
  );
}

// ------------------------------------------------------------
// 3. Kiểm tra
// ------------------------------------------------------------
export function Bai04StateSuKien() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);

  function chamDiem() {
    const r: { mota: string; ok: boolean; chiTiet?: string }[] = [];

    // Kiểm tra BatTatDen
    const denEl = document.querySelector("#test-batatden p");
    const batEl = document.querySelector("#test-batatden button");
    const truocBam = denEl?.textContent;
    batEl?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    // Sau khi bấm, cần đợi React re-render — dùng setTimeout 0
    setTimeout(() => {
      const sauBam = denEl?.textContent;
      r.push({
        mota: "BatTatDen thay đổi text khi bấm nút",
        ok: truocBam !== sauBam,
        chiTiet: `Trước: "${truocBam}" → Sau: "${sauBam}"`,
      });
    }, 50);

    // Kiểm tra OhapCoBoDem
    const inputEl =
      document.querySelector<HTMLInputElement>("#test-ohap input");
    const demEl = document.querySelector("#test-ohap p");
    if (inputEl) {
      Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
      )?.set?.call(inputEl, "hello");
      inputEl.dispatchEvent(new Event("input", { bubbles: true }));
    }
    setTimeout(() => {
      r.push({
        mota: "OhapCoBoDem hiển thị số ký tự",
        ok: !!demEl?.textContent?.includes("5"),
        chiTiet: demEl?.textContent ?? undefined,
      });
      setResults([...r]);
    }, 100);

    // Kiểm tra BinhChon
    const nutCam = Array.from(
      document.querySelectorAll("#test-binhchon button"),
    ).find((b) => b.textContent === "Cam");
    nutCam?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    setTimeout(() => {
      const luaEl = document.querySelector("#test-binhchon p");
      r.push({
        mota: "BinhChon hiển thị 'Bạn chọn: Cam' sau khi bấm Cam",
        ok: !!luaEl?.textContent?.includes("Cam"),
        chiTiet: luaEl?.textContent ?? undefined,
      });
      setResults([...r]);
    }, 150);
  }

  return (
    <div>
      <h1>Bài 04: State & sự kiện</h1>
      <p className="ly-thuyet">
        <code>{"const [giaTri, setGiaTri] = useState(banDau)"}</code> — khi gọi{" "}
        <code>setGiaTri(moi)</code>, React re-render component. Không sửa state
        trực tiếp (<code>giaTri = moi</code>) — React sẽ không biết để vẽ lại!
      </p>

      <h2>Demo</h2>
      <BoDemMau />

      <h2>Bài tập</h2>
      <div className="demo-section">
        <p>
          <strong>TODO 1:</strong> Hoàn thiện BatTatDen — hiển thị trạng thái +
          nút toggle
        </p>
        <BatTatDen />
        <p>
          <strong>TODO 2:</strong> Hoàn thiện OhapCoBoDem — input controlled +
          đếm ký tự
        </p>
        <OhapCoBoDem />
        <p>
          <strong>TODO 3:</strong> Hoàn thiện BinhChon — 3 nút chọn, hiển thị
          lựa chọn
        </p>
        <BinhChon />
      </div>

      {/* Vùng DOM ẩn để kiểm tra tự động */}
      <div style={{ display: "none" }}>
        <div id="test-batatden">
          <BatTatDen />
        </div>
        <div id="test-ohap">
          <OhapCoBoDem />
        </div>
        <div id="test-binhchon">
          <BinhChon />
        </div>
      </div>

      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

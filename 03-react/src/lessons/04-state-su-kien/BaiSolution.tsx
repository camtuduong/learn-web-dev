// ĐÁP ÁN — Bài 04: State & sự kiện
import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

function BatTatDen() {
  const [dangBat, setDangBat] = useState(false);
  return (
    <div className="demo-section">
      <p>Trạng thái: {dangBat ? "☀️ Sáng" : "🌙 Tối"}</p>
      <button className="btn" onClick={() => setDangBat(!dangBat)}>
        Bật/Tắt
      </button>
    </div>
  );
}

function OhapCoBoDem() {
  const [noiDung, setNoiDung] = useState("");
  return (
    <div className="demo-section">
      <input
        type="text"
        placeholder="Gõ gì đó..."
        value={noiDung}
        onChange={(e) => setNoiDung(e.target.value)}
      />
      <p>{noiDung.length} ký tự</p>
    </div>
  );
}

function BinhChon() {
  const [luaChon, setLuaChon] = useState("");
  const cacLua = ["Táo", "Cam", "Xoài"];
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
      <p>{luaChon ? `Bạn chọn: ${luaChon}` : "Chưa chọn"}</p>
    </div>
  );
}

export function Bai04StateSuKien() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);

  function chamDiem() {
    const r: { mota: string; ok: boolean; chiTiet?: string }[] = [];
    const denEl = document.querySelector("#test-batatden-s p");
    const batEl = document.querySelector("#test-batatden-s button");
    const truocBam = denEl?.textContent;
    batEl?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    setTimeout(() => {
      const sauBam = denEl?.textContent;
      r.push({
        mota: "BatTatDen thay đổi text khi bấm nút",
        ok: truocBam !== sauBam,
        chiTiet: `"${truocBam}" → "${sauBam}"`,
      });
      const demEl = document.querySelector("#test-ohap-s p");
      r.push({
        mota: "OhapCoBoDem hiển thị số ký tự '0 ký tự'",
        ok: !!demEl?.textContent?.includes("0"),
        chiTiet: demEl?.textContent ?? undefined,
      });
      const nutCam = Array.from(
        document.querySelectorAll("#test-binhchon-s button"),
      ).find((b) => b.textContent === "Cam");
      nutCam?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      setTimeout(() => {
        const luaEl = document.querySelector("#test-binhchon-s p");
        r.push({
          mota: "BinhChon hiển thị 'Bạn chọn: Cam'",
          ok: !!luaEl?.textContent?.includes("Cam"),
          chiTiet: luaEl?.textContent ?? undefined,
        });
        setResults([...r]);
      }, 50);
    }, 50);
  }

  return (
    <div>
      <h1>Bài 04: State & sự kiện (ĐÁP ÁN)</h1>
      <div style={{ display: "none" }}>
        <div id="test-batatden-s">
          <BatTatDen />
        </div>
        <div id="test-ohap-s">
          <OhapCoBoDem />
        </div>
        <div id="test-binhchon-s">
          <BinhChon />
        </div>
      </div>
      <div className="demo-section">
        <BatTatDen />
        <OhapCoBoDem />
        <BinhChon />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

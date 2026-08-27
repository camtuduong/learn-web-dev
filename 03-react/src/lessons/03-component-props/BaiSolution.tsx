// ĐÁP ÁN — Bài 03: Component & Props
import { KiemTra } from "../../KiemTra.js";
import { useState } from "react";

interface NhanVatProps {
  ten: string;
  lop: number;
  diem: number;
}
function NhanVat({ ten, lop, diem }: NhanVatProps) {
  return (
    <div>
      <h4>{ten}</h4>
      <p>
        Lớp {lop} — Điểm: {diem}
      </p>
    </div>
  );
}

interface NutHanhProps {
  nhan: string;
  mauSac?: string;
  onClick: () => void;
}
function NutHanh({ nhan, mauSac = "#2563eb", onClick }: NutHanhProps) {
  return (
    <button
      onClick={onClick}
      style={{
        background: mauSac,
        color: "white",
        border: "none",
        borderRadius: 6,
        padding: "7px 14px",
        cursor: "pointer",
      }}
    >
      {nhan}
    </button>
  );
}

function TheThongKe({ tieuDe, soLuong }: { tieuDe: string; soLuong: number }) {
  return (
    <div className="demo-section" style={{ display: "inline-block" }}>
      <div style={{ fontSize: "0.8rem", color: "#666" }}>{tieuDe}</div>
      <div style={{ fontSize: "1.8rem", fontWeight: "bold" }}>{soLuong}</div>
    </div>
  );
}

export function Bai03ComponentProps() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  const [nutDaBam, setNutDaBam] = useState(false);

  function chamDiem() {
    const r = [];
    const h4 = document.querySelector("#test-nhanvat-s h4");
    const p = document.querySelector("#test-nhanvat-s p");
    r.push({
      mota: "NhanVat có <h4> với tên 'Đường'",
      ok: h4?.textContent === "Đường",
      chiTiet: h4?.textContent ?? undefined,
    });
    r.push({
      mota: "NhanVat có <p> với lớp và điểm",
      ok: !!p?.textContent?.includes("12") && !!p?.textContent?.includes("9"),
      chiTiet: p?.textContent ?? undefined,
    });
    r.push({ mota: "NutHanh gọi onClick khi click", ok: nutDaBam });
    const theEl = document.querySelector("#test-thethongke-s");
    r.push({
      mota: "TheThongKe render được",
      ok: !theEl?.textContent?.includes("Chưa cài đặt"),
    });
    setResults(r);
  }

  return (
    <div>
      <h1>Bài 03: Component & Props (ĐÁP ÁN)</h1>
      <div style={{ display: "none" }}>
        <div id="test-nhanvat-s">
          <NhanVat ten="Đường" lop={12} diem={9} />
        </div>
        <div id="test-thethongke-s">
          <TheThongKe tieuDe="Tin nhắn" soLuong={42} />
        </div>
      </div>
      <div className="demo-section">
        <NhanVat ten="Đường" lop={12} diem={9} />
        <NutHanh nhan="Test NutHanh" onClick={() => setNutDaBam(true)} />
        {nutDaBam && (
          <span style={{ marginLeft: 8, color: "green" }}>✅ Đã bấm!</span>
        )}
        <TheThongKe tieuDe="Tin nhắn" soLuong={42} />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

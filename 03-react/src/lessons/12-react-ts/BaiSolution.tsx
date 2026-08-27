// ĐÁP ÁN — Bài 12: React + TypeScript
import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

interface TheDuLieuProps {
  tieuDe: string;
  soLuong: number;
  donVi?: string;
  xu_huong?: "len" | "xuong" | "khongdoi";
}
function TheDuLieu({ tieuDe, soLuong, donVi = "", xu_huong }: TheDuLieuProps) {
  const mui =
    xu_huong === "len"
      ? "↑"
      : xu_huong === "xuong"
        ? "↓"
        : xu_huong === "khongdoi"
          ? "→"
          : "";
  const mauMui =
    xu_huong === "len"
      ? "seagreen"
      : xu_huong === "xuong"
        ? "crimson"
        : "goldenrod";
  return (
    <div className="demo-section" style={{ display: "inline-block" }}>
      <div style={{ fontSize: "0.8rem", color: "#666" }}>{tieuDe}</div>
      <div style={{ fontSize: "1.6rem", fontWeight: "bold" }}>
        {soLuong.toLocaleString()} {donVi}{" "}
        <span style={{ color: mauMui }}>{mui}</span>
      </div>
    </div>
  );
}

function DanhSachCoKieu<T>({
  items,
  renderItem,
  keySelector,
}: {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keySelector: (item: T) => string | number;
}) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={keySelector(item)}>{renderItem(item, i)}</li>
      ))}
    </ul>
  );
}

function xuLyChangeInput(e: React.ChangeEvent<HTMLInputElement>): void {
  console.log("Giá trị:", e.target.value);
}

export function Bai12ReactTS() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    setResults([
      { mota: "TheDuLieu render được", ok: true },
      { mota: "DanhSachCoKieu generic render được", ok: true },
    ]);
  }
  return (
    <div>
      <h1>Bài 12: React + TypeScript (ĐÁP ÁN)</h1>
      <div className="demo-section">
        <TheDuLieu
          tieuDe="Người dùng"
          soLuong={1284}
          donVi="người"
          xu_huong="len"
        />
        <TheDuLieu tieuDe="Tin nhắn" soLuong={427} xu_huong="xuong" />
        <DanhSachCoKieu
          items={[
            { id: 1, ten: "An" },
            { id: 2, ten: "Bình" },
          ]}
          renderItem={(item) => <span>{item.ten}</span>}
          keySelector={(item) => item.id}
        />
        <input
          type="text"
          placeholder="Gõ để kiểm tra..."
          onChange={xuLyChangeInput}
        />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

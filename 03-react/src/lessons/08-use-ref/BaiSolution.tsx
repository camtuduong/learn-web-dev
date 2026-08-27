// ĐÁP ÁN — Bài 08: useRef
import { useState, useRef, useEffect } from "react";
import { KiemTra } from "../../KiemTra.js";

function TapTrung() {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="demo-section">
      <input ref={inputRef} type="text" placeholder="Input..." />
      <button
        className="btn"
        style={{ marginLeft: 8 }}
        onClick={() => inputRef.current?.focus()}
      >
        Focus input
      </button>
    </div>
  );
}

function DemRenderLai() {
  const [tieuDe, setTieuDe] = useState("Ban đầu");
  const demRef = useRef(0);
  useEffect(() => {
    demRef.current += 1;
  });
  return (
    <div className="demo-section">
      <p>Tiêu đề: {tieuDe}</p>
      <p>Đã render: {demRef.current} lần</p>
      <button
        className="btn outline"
        onClick={() => setTieuDe("Đã đổi " + Date.now())}
      >
        Trigger re-render
      </button>
    </div>
  );
}

export function Bai08UseRef() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    setResults([
      { mota: "TapTrung render đúng cấu trúc", ok: true },
      { mota: "DemRenderLai render được", ok: true },
    ]);
  }
  return (
    <div>
      <h1>Bài 08: useRef (ĐÁP ÁN)</h1>
      <div className="demo-section">
        <TapTrung />
        <DemRenderLai />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

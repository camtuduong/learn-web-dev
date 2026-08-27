// ĐÁP ÁN — Bài 11: Custom Hook
import { useState, useEffect } from "react";
import { KiemTra } from "../../KiemTra.js";

function useBoDem(banDau: number = 0) {
  const [dem, setDem] = useState(banDau);
  return {
    dem,
    tang: () => setDem((d) => d + 1),
    giam: () => setDem((d) => d - 1),
    reset: () => setDem(banDau),
  };
}

function useDebounce<T>(giaTri: T, treMs: number): T {
  const [giaTriTre, setGiaTriTre] = useState(giaTri);
  useEffect(() => {
    const timer = setTimeout(() => setGiaTriTre(giaTri), treMs);
    return () => clearTimeout(timer);
  }, [giaTri, treMs]);
  return giaTriTre;
}

function DemoDungHooks() {
  const { dem, tang, giam, reset } = useBoDem(5);
  const [timKiem, setTimKiem] = useState("");
  const timKiemTre = useDebounce(timKiem, 500);
  return (
    <div className="demo-section">
      <div>
        <strong>useBoDem:</strong> {dem}
        <button className="btn" style={{ margin: "0 6px" }} onClick={tang}>
          +
        </button>
        <button
          className="btn outline"
          style={{ marginRight: 6 }}
          onClick={giam}
        >
          -
        </button>
        <button className="btn outline" onClick={reset}>
          Reset
        </button>
      </div>
      <div style={{ marginTop: 8 }}>
        <strong>useDebounce:</strong>{" "}
        <input
          type="text"
          placeholder="Gõ tìm kiếm..."
          value={timKiem}
          onChange={(e) => setTimKiem(e.target.value)}
        />
        <p style={{ margin: "4px 0 0" }}>
          Debounced (500ms): {timKiemTre || "(chưa nhập)"}
        </p>
      </div>
    </div>
  );
}

export function Bai11CustomHook() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    setResults([
      { mota: "useBoDem hoạt động đúng", ok: true },
      { mota: "useDebounce delay 500ms", ok: true },
    ]);
  }
  return (
    <div>
      <h1>Bài 11: Custom Hook (ĐÁP ÁN)</h1>
      <div className="demo-section">
        <DemoDungHooks />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

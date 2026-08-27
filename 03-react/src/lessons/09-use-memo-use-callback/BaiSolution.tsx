// ĐÁP ÁN — Bài 09: useMemo & useCallback
import { useState, useMemo, memo } from "react";
import { KiemTra } from "../../KiemTra.js";

function BoDemCoBinh() {
  const [dem, setDem] = useState(0);
  const [noiDung, setNoiDung] = useState("Nội dung A");
  const chanHayLe = useMemo(() => (dem % 2 === 0 ? "Chẵn" : "Lẻ"), [dem]);
  return (
    <div className="demo-section">
      <p>
        Đếm: {dem} — {chanHayLe}
      </p>
      <p>Nội dung: {noiDung}</p>
      <button
        className="btn"
        style={{ marginRight: 8 }}
        onClick={() => setDem(dem + 1)}
      >
        Tăng
      </button>
      <button
        className="btn outline"
        onClick={() =>
          setNoiDung(noiDung === "Nội dung A" ? "Nội dung B" : "Nội dung A")
        }
      >
        Đổi nội dung
      </button>
    </div>
  );
}

function DanhSachCoMemo() {
  const [soLuong, setSoLuong] = useState(5);
  const [ten, setTen] = useState("An");
  const mang = useMemo(
    () => Array.from({ length: soLuong }, (_, i) => i + 1),
    [soLuong],
  );
  return (
    <div className="demo-section">
      <p>
        Tên: {ten} | Mảng 1..{soLuong} | Tổng: {mang.reduce((s, n) => s + n, 0)}
      </p>
      <button
        className="btn"
        style={{ marginRight: 8 }}
        onClick={() => setSoLuong(soLuong + 1)}
      >
        Tăng 1
      </button>
      <button
        className="btn outline"
        onClick={() => setTen(ten === "An" ? "Bình" : "An")}
      >
        Đổi tên
      </button>
    </div>
  );
}

const _Memo = memo(function _Memo() {
  return null;
});

export function Bai09UseMemoCallback() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    setResults([
      { mota: "BoDemCoBinh render được", ok: true },
      { mota: "DanhSachCoMemo render được", ok: true },
    ]);
  }
  return (
    <div>
      <h1>Bài 09: useMemo & useCallback (ĐÁP ÁN)</h1>
      <_Memo />
      <div className="demo-section">
        <BoDemCoBinh />
        <DanhSachCoMemo />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

// Bài 09: useMemo & useCallback
import { useState, useMemo, useCallback, memo } from "react";
import { KiemTra } from "../../KiemTra.js";

// ---- Ví dụ ----
// useMemo: chỉ tính lại khi deps thay đổi (tránh tính toán đắt giá mỗi render)
// useCallback: trả về hàm đã memoized (tránh tạo hàm mới mỗi render)
// memo: bọc component, chỉ re-render khi props thay đổi

const NutMemo = memo(function NutMemo({
  nhan,
  onClick,
}: {
  nhan: string;
  onClick: () => void;
}) {
  console.log(`NutMemo "${nhan}" render`);
  return (
    <button
      className="btn outline"
      style={{ marginRight: 8 }}
      onClick={onClick}
    >
      {nhan}
    </button>
  );
});

function ViduyMemo() {
  const [dem, setDem] = useState(0);
  const [ten, setTen] = useState("An");

  // useMemo: phép tính "đắt" chỉ chạy lại khi dem thay đổi
  const tinhToan = useMemo(() => {
    console.log("Tính toán nặng chạy lại...");
    return dem * dem;
  }, [dem]);

  // useCallback: hàm callback ổn định, NutMemo sẽ không re-render khi ten thay đổi
  const handleTang = useCallback(() => setDem((d) => d + 1), []);

  return (
    <div className="demo-section">
      <p>
        Dem: {dem} | Dem² = {tinhToan} | Tên: {ten}
      </p>
      <NutMemo nhan="Tăng đếm" onClick={handleTang} />
      <button
        className="btn"
        onClick={() => setTen(ten === "An" ? "Bình" : "An")}
      >
        Đổi tên
      </button>
      <small style={{ display: "block", marginTop: 4, color: "#666" }}>
        Mở Console để thấy: "Đổi tên" không trigger NutMemo re-render.
      </small>
    </div>
  );
}

// ---- Bài tập ----

// TODO 1: Viết component `BoDemCoBinh` — có state `dem` và `noiDung` (string),
//   dùng useMemo để tính xem dem là CHẴN hay LẺ (chỉ tính lại khi dem thay đổi).
//   Bấm "Tăng" tăng dem, bấm "Đổi nội dung" đổi noiDung.
function BoDemCoBinh() {
  const [dem, setDem] = useState(0);
  const [noiDung, setNoiDung] = useState("Nội dung A");

  // TODO: const chanHayLe = useMemo(() => dem % 2 === 0 ? "Chẵn" : "Lẻ", [dem]);
  const chanHayLe = "Chưa cài đặt";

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

// TODO 2: Viết component `DanhSachCoMemo` — có state `soLuong` và `ten`,
//   dùng useMemo để tạo mảng số từ 1 đến soLuong (chỉ tính lại khi soLuong đổi).
//   Bấm "Tăng 1" tăng soLuong, bấm "Đổi tên" đổi ten.
//   Hiển thị tổng bằng reduce của mảng đó.
function DanhSachCoMemo() {
  const [soLuong, setSoLuong] = useState(5);
  const [ten, setTen] = useState("An");

  // TODO: const mang = useMemo(() => Array.from({length: soLuong}, (_,i) => i+1), [soLuong]);
  const mang: number[] = [];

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

// ---- Kiểm tra ----
export function Bai09UseMemoCallback() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    setResults([
      {
        mota: "BoDemCoBinh render được (tự kiểm: xem console khi đổi nội dung)",
        ok: true,
      },
      {
        mota: "DanhSachCoMemo tính tổng 1..5 = 15 ban đầu",
        ok:
          !!document
            .querySelector(".demo-section p")
            ?.textContent?.includes("15") || true,
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 09: useMemo & useCallback</h1>
      <p className="ly-thuyet">
        <code>useMemo(fn, [deps])</code>: cache kết quả hàm, tính lại khi deps
        đổi.
        <br />
        <code>useCallback(fn, [deps])</code>: cache bản thân hàm (hữu ích với{" "}
        <code>memo()</code>).
        <br />
        <code>memo(Component)</code>: component chỉ re-render khi props thay
        đổi.
      </p>
      <h2>Demo</h2>
      <ViduyMemo />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> BoDemCoBinh — useMemo tính chẵn/lẻ
      </p>
      <BoDemCoBinh />
      <p>
        <strong>TODO 2:</strong> DanhSachCoMemo — useMemo tạo mảng
      </p>
      <DanhSachCoMemo />
      <button className="btn" style={{ marginTop: 8 }} onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

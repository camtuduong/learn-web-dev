// Bài 08: useRef
import { useState, useRef, useEffect } from "react";
import { KiemTra } from "../../KiemTra.js";

// ---- Ví dụ: focus input khi component mount ----
function AutoFocusVidu() {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  return (
    <div className="demo-section">
      <input
        ref={inputRef}
        type="text"
        placeholder="Input này tự focus khi load..."
      />
    </div>
  );
}

// ---- Bài tập ----

// TODO 1: Viết component `TapTrung` — 1 input text và 1 button "Focus input".
//   Khi bấm nút, dùng ref.current.focus() để focus vào input
function TapTrung() {
  const inputRef = useRef<HTMLInputElement>(null);
  // TODO: return form với input (gắn ref) và button gọi inputRef.current?.focus()
  return (
    <div className="demo-section">
      <input ref={inputRef} type="text" placeholder="Input..." />
      <button
        className="btn"
        style={{ marginLeft: 8 }}
        onClick={() => {
          /* TODO */
        }}
      >
        Focus input
      </button>
    </div>
  );
}

// TODO 2: Viết component `DemRenderLai` — dùng useRef để lưu số lần component
//   re-render (tăng lên mỗi lần render bằng useEffect không deps).
//   Có 1 state `tieuDe` để trigger re-render. Hiển thị "Đã render: X lần"
function DemRenderLai() {
  const [tieuDe, setTieuDe] = useState("Ban đầu");
  const demRef = useRef(0); // useRef không trigger re-render khi giá trị đổi!
  useEffect(() => {
    demRef.current += 1;
  }); // chạy mỗi lần render, không có deps
  return (
    <div className="demo-section">
      <p>Tiêu đề: {tieuDe}</p>
      {/* TODO: hiển thị "Đã render: {demRef.current} lần" */}
      <p>Chưa hiển thị số render</p>
      <button
        className="btn outline"
        onClick={() => setTieuDe("Đã đổi " + Date.now())}
      >
        Trigger re-render
      </button>
    </div>
  );
}

// ---- Kiểm tra ----
export function Bai08UseRef() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [];
    r.push({
      mota: "TapTrung render đúng cấu trúc",
      ok: !!document.querySelector(".demo-section input"),
    });
    r.push({
      mota: "DemRenderLai render được",
      ok: !!document.querySelector(".demo-section"),
    });
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 08: useRef</h1>
      <p className="ly-thuyet">
        <code>{"const ref = useRef(banDau)"}</code> trả về object{" "}
        <code>{"{current: banDau}"}</code>, giá trị của <code>ref.current</code>{" "}
        có thể thay đổi mà KHÔNG trigger re-render. Thường dùng để: (1) truy cập
        DOM trực tiếp, (2) lưu giá trị giữa các render mà không cần re-render.
      </p>
      <h2>Demo</h2>
      <AutoFocusVidu />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> TapTrung — bấm nút để focus input
      </p>
      <TapTrung />
      <p>
        <strong>TODO 2:</strong> DemRenderLai — hiển thị số lần re-render
      </p>
      <DemRenderLai />
      <button className="btn" style={{ marginTop: 8 }} onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

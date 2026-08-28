// ĐÁP ÁN — Bài 14: React Render Model, Snapshot và State Batching
import { useEffect, useRef, useState } from "react";
import { KiemTra } from "../../KiemTra.js";

function VidyuSnapshot() {
  const [count, setCount] = useState(0);
  return (
    <div className="demo-section">
      <p>
        Count: <strong>{count}</strong>
      </p>
      <button
        className="btn outline"
        onClick={() => {
          setCount(count + 1);
          setCount(count + 1);
          setCount(count + 1);
        }}
      >
        +3 theo snapshot
      </button>
      <button
        className="btn"
        style={{ marginLeft: 8 }}
        onClick={() => {
          setCount((c) => c + 1);
          setCount((c) => c + 1);
          setCount((c) => c + 1);
        }}
      >
        +3 functional updater
      </button>
    </div>
  );
}

function TangBaLan() {
  const [count, setCount] = useState(0);
  return (
    <button
      data-testid="tang-ba-lan-s"
      className="btn"
      onClick={() => {
        setCount((current) => current + 1);
        setCount((current) => current + 1);
        setCount((current) => current + 1);
      }}
    >
      Count: {count}
    </button>
  );
}

function taoDanhSachLon() {
  return Array.from({ length: 1000 }, (_, index) => index + 1);
}
function KhoiTaoLazy() {
  const [items, setItems] = useState(() => taoDanhSachLon());
  return (
    <div className="demo-section">
      <p>Danh sách có {items.length} phần tử</p>
      <button
        className="btn outline"
        onClick={() => setItems((current) => [...current, current.length + 1])}
      >
        Thêm
      </button>
    </div>
  );
}

function DuLieuSuyDien() {
  const [items, setItems] = useState([
    { id: 1, hoanThanh: false },
    { id: 2, hoanThanh: true },
  ]);
  const [chiHienChuaXong, setChiHienChuaXong] = useState(false);
  const hienThi = chiHienChuaXong
    ? items.filter((item) => !item.hoanThanh)
    : items;
  const soLuongChuaXong = items.filter((item) => !item.hoanThanh).length;
  return (
    <div className="demo-section">
      <p>Còn {soLuongChuaXong} việc chưa xong</p>
      <button
        className="btn outline"
        onClick={() => setChiHienChuaXong((current) => !current)}
      >
        {chiHienChuaXong ? "Tất cả" : "Chỉ chưa xong"}
      </button>
      <ul>
        {hienThi.map((item) => (
          <li key={item.id}>
            #{item.id} {item.hoanThanh ? "✅" : "⏳"}
          </li>
        ))}
      </ul>
      <button
        className="btn outline"
        onClick={() =>
          setItems((current) =>
            current.map((item) => ({ ...item, hoanThanh: !item.hoanThanh })),
          )
        }
      >
        Đảo trạng thái
      </button>
    </div>
  );
}

function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
function DemoPrevious() {
  const [value, setValue] = useState(0);
  const previous = usePrevious(value);
  return (
    <div className="demo-section">
      <p>
        Hiện tại: {value} | Render trước: {previous ?? "chưa có"}
      </p>
      <button
        className="btn outline"
        onClick={() => setValue((current) => current + 1)}
      >
        Đổi value
      </button>
    </div>
  );
}

export function Bai14RenderModel() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const button = document.querySelector<HTMLButtonElement>(
      '[data-testid="tang-ba-lan-s"]',
    );
    button?.click();
    setTimeout(
      () =>
        setResults([
          {
            mota: "TangBaLan dùng functional updater để tăng đúng 3",
            ok: button?.textContent?.includes("Count: 3") ?? false,
            chiTiet: button?.textContent ?? undefined,
          },
          {
            mota: "Lazy initializer tạo 1000 item",
            ok: document.body.textContent?.includes("1000") ?? false,
          },
        ]),
      30,
    );
  }
  return (
    <div>
      <h1>Bài 14: Render Model & State Snapshot (ĐÁP ÁN)</h1>
      <div style={{ display: "none" }}>
        <TangBaLan />
      </div>
      <VidyuSnapshot />
      <KhoiTaoLazy />
      <DuLieuSuyDien />
      <DemoPrevious />
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

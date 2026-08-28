// ============================================================
// Bài 14: React Render Model, Snapshot và State Batching
// ------------------------------------------------------------
// 📖 React không "sửa DOM ngay tại dòng setState". Hãy hình dung:
//   1. Trigger: event/parent update gọi setState.
//   2. Render: React gọi lại component để tạo một snapshot JSX mới.
//   3. Commit: React so sánh snapshot mới với cũ rồi cập nhật DOM tối thiểu.
//
//   Mỗi lần render là một SNAPSHOT: biến state bên trong event handler
//   giữ giá trị của render đó. Vì vậy 3 lần `setCount(count + 1)`
//   trong cùng một click chỉ thường tăng 1: cả 3 đều nhìn thấy cùng
//   snapshot `count`. Dùng functional updater `setCount(c => c + 1)`
//   để xếp 3 update dựa trên kết quả update trước.
//
//   React 18+ tự động batch nhiều state update trong event, Promise và
//   timeout. Đừng dùng state như biến mutable; hãy mô tả UI từ state.
// ============================================================

import { useEffect, useRef, useState } from "react";
import { KiemTra } from "../../KiemTra.js";

function VidyuSnapshot() {
  const [count, setCount] = useState(0);
  const [thongBao, setThongBao] = useState("");

  function tangSaiBaLan() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    setThongBao("Ba update cùng snapshot thường chỉ tăng 1");
  }

  function tangDungBaLan() {
    setCount((current) => current + 1);
    setCount((current) => current + 1);
    setCount((current) => current + 1);
    setThongBao("Functional updater xếp được 3 update");
  }

  return (
    <div className="demo-section">
      <p>
        Count: <strong data-testid="snapshot-count">{count}</strong>
      </p>
      <button className="btn outline" onClick={tangSaiBaLan}>
        +3 viết theo snapshot
      </button>
      <button className="btn" style={{ marginLeft: 8 }} onClick={tangDungBaLan}>
        +3 functional updater
      </button>
      {thongBao && <p>{thongBao}</p>}
    </div>
  );
}

// TODO 1: Hoàn thiện component `TangBaLan` để một lần click tăng count đúng 3.
//   Không dùng count + 1 ba lần; dùng functional updater.
function TangBaLan() {
  const [count, setCount] = useState(0);
  function tang() {
    // TODO: gọi setCount(current => current + 1) ba lần
  }
  return (
    <button data-testid="tang-ba-lan" className="btn" onClick={tang}>
      Count: {count}
    </button>
  );
}

// TODO 2: Viết component `KhoiTaoLazy` dùng lazy initializer:
//   `useState(() => taoDanhSachLon())`, không gọi `taoDanhSachLon()` trực tiếp.
//   Hiển thị số phần tử và nút thêm một phần tử.
function taoDanhSachLon() {
  return Array.from({ length: 1000 }, (_, index) => index + 1);
}
function KhoiTaoLazy() {
  // TODO: dùng lazy initializer và state setter để thêm item
  const [items, setItems] = useState<number[]>([]);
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

// TODO 3: Viết component `DuLieuSuyDien` có state `items` là mảng
//   `{id:number; hoanThanh:boolean}` và state `chiHienChuaXong`.
//   Không tạo state `soLuongChuaXong`; hãy derive bằng filter mỗi render.
function DuLieuSuyDien() {
  const [items, setItems] = useState([
    { id: 1, hoanThanh: false },
    { id: 2, hoanThanh: true },
  ]);
  const [chiHienChuaXong, setChiHienChuaXong] = useState(false);
  // TODO: derive `hienThi` và `soLuongChuaXong` từ items
  const hienThi = items;
  const soLuongChuaXong = 0;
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

// TODO 4: Viết custom hook `usePrevious<T>(value: T): T | undefined` dùng
//   useRef + useEffect. Nó trả về giá trị ở render trước, không phải hiện tại.
function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  // TODO: useEffect(() => { ref.current = value; }, [value]); return ref.current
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
    const r: { mota: string; ok: boolean; chiTiet?: string }[] = [];
    const button = document.querySelector<HTMLButtonElement>(
      '[data-testid="tang-ba-lan"]',
    );
    button?.click();
    setTimeout(() => {
      r.push({
        mota: "TangBaLan dùng functional updater để tăng đúng 3",
        ok: button?.textContent?.includes("Count: 3") ?? false,
        chiTiet: button?.textContent ?? undefined,
      });
      r.push({
        mota: "DuLieuSuyDien render được",
        ok: !!document.querySelector(".demo-section"),
      });
      setResults(r);
    }, 30);
  }
  return (
    <div>
      <h1>Bài 14: Render Model & State Snapshot</h1>
      <p className="ly-thuyet">
        Mỗi render là một snapshot. State setter xếp update; React render rồi
        commit. Khi update dựa trên state trước đó, dùng{" "}
        <code>setState(current =&gt; next)</code>. State là source of truth; dữ
        liệu có thể tính được nên derive, đừng nhân bản thành state thứ hai.
      </p>
      <h2>Demo</h2>
      <VidyuSnapshot />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> Functional updater
      </p>
      <TangBaLan />
      <p>
        <strong>TODO 2:</strong> Lazy initializer
      </p>
      <KhoiTaoLazy />
      <p>
        <strong>TODO 3:</strong> Derived data, không lưu state dư thừa
      </p>
      <DuLieuSuyDien />
      <p>
        <strong>TODO 4:</strong> usePrevious bằng ref + effect
      </p>
      <DemoPrevious />
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

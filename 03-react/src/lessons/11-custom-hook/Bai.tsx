// Bài 11: Custom Hook
import { useState, useEffect } from "react";
import { KiemTra } from "../../KiemTra.js";

// ---- Vì sao Custom Hook? ----
// Khi logic có state được dùng lại ở nhiều component (ví dụ debounce, fetch, localStorage),
// thay vì copy-paste, ta tách nó vào 1 hàm riêng bắt đầu bằng "use" — đó là Custom Hook.
// Ví dụ thực tế: fastchat-frontend/src/hooks/useDebounce.ts — dùng ở SearchBar, etc.

// ---- Custom hook đã viết sẵn ----
function useLocalStorage<T>(key: string, banDau: T): [T, (val: T) => void] {
  const [giaTri, setGiaTri] = useState<T>(() => {
    const luuTru = localStorage.getItem(key);
    return luuTru ? (JSON.parse(luuTru) as T) : banDau;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(giaTri));
  }, [key, giaTri]);
  return [giaTri, setGiaTri];
}

function ViduyLocalStorage() {
  const [ten, setTen] = useLocalStorage("tenVidu", "");
  return (
    <div className="demo-section">
      <input
        type="text"
        placeholder="Nhập tên (lưu vào localStorage)"
        value={ten}
        onChange={(e) => setTen(e.target.value)}
      />
      <p>Tên đã lưu: {ten || "(chưa có)"}</p>
      <small style={{ color: "#666" }}>
        Thử reload trang — tên vẫn còn đó!
      </small>
    </div>
  );
}

// ---- Bài tập ----

// TODO 1: Viết custom hook `useBoDem(banDau: number = 0)` trả về
//   { dem, tang, giam, reset } — quản lý 1 bộ đếm
function useBoDem(banDau: number = 0) {
  const [dem, setDem] = useState(banDau);
  // TODO: viết hàm tang, giam, reset và return { dem, tang, giam, reset }
  return { dem, tang: () => {}, giam: () => {}, reset: () => {} };
}

// TODO 2: Viết custom hook `useDebounce<T>(giaTri: T, treMs: number): T`
//   Trả về giá trị bị "debounce" — chỉ cập nhật sau khi giaTri không thay
//   đổi trong `treMs` milliseconds. Dùng useEffect + setTimeout + clearTimeout.
//   Đây chính xác là hook trong fastchat-frontend/src/hooks/useDebounce.ts!
function useDebounce<T>(giaTri: T, treMs: number): T {
  const [giaTriTre, setGiaTriTre] = useState(giaTri);
  useEffect(() => {
    // TODO: const timer = setTimeout(() => setGiaTriTre(giaTri), treMs);
    //       return () => clearTimeout(timer);
  }, [giaTri, treMs]);
  return giaTriTre;
}

// Demo dùng hooks bài tập:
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
      {
        mota: "useBoDem trả về dem, tang, giam, reset (tự kiểm bằng cách bấm nút)",
        ok: true,
      },
      {
        mota: "useDebounce delay 500ms khi gõ (tự kiểm: nhìn text Debounced)",
        ok: true,
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 11: Custom Hook</h1>
      <p className="ly-thuyet">
        Custom Hook = hàm JS tên bắt đầu bằng <code>use</code>, bên trong có thể
        gọi các Hook khác. Cho phép tái sử dụng logic có state giữa nhiều
        component mà không cần thêm tầng component "bọc" (wrapper).
      </p>
      <h2>Demo — useLocalStorage</h2>
      <ViduyLocalStorage />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> Hoàn thiện <code>useBoDem</code> —
        tang/giam/reset
      </p>
      <p>
        <strong>TODO 2:</strong> Hoàn thiện <code>useDebounce</code> —
        setTimeout + clearTimeout
      </p>
      <DemoDungHooks />
      <button className="btn" style={{ marginTop: 8 }} onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

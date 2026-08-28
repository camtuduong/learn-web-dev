// ============================================================
// Bài 16: Async Effect, Cancellation và React Concurrency
// ------------------------------------------------------------
// 📖 useEffect + fetch có 3 bài toán production:
//   1. Race condition: request A cũ về sau request B mới và ghi đè dữ liệu mới.
//   2. Memory/update-after-unmount: component đã biến mất nhưng Promise vẫn resolve.
//   3. UI bị block khi lọc/render danh sách lớn.
//
//   Giải pháp:
//   - AbortController huỷ request trước khi effect chạy lại/unmount.
//   - requestId hoặc cleanup flag bảo đảm chỉ request hiện tại được commit.
//   - startTransition đánh dấu update không khẩn cấp; useDeferredValue cho
//     một bản sao "trễ có chủ ý" để input vẫn phản hồi.
//
//   Quy tắc: event handler bắt đầu hành động; effect đồng bộ với hệ thống
//   bên ngoài. Đừng dùng effect để tính dữ liệu có thể derive trong render.
// ============================================================

import { useDeferredValue, useEffect, useState, useTransition } from "react";
import { KiemTra } from "../../KiemTra.js";

type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function fakeSearch(query: string, signal: AbortSignal): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      const data = ["React", "Reducer", "Ref", "Render", "Router"].filter(
        (item) => item.toLowerCase().includes(query.toLowerCase()),
      );
      resolve(data);
    }, 80);
    signal.addEventListener(
      "abort",
      () => {
        window.clearTimeout(timer);
        reject(new DOMException("Request bị huỷ", "AbortError"));
      },
      { once: true },
    );
  });
}

function VidyuConcurrency() {
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();
  const deferredQuery = useDeferredValue(query);
  const items = Array.from(
    { length: 4000 },
    (_, index) =>
      `Mục ${index + 1} ${index % 2 === 0 ? "React" : "TypeScript"}`,
  );
  const filtered = items
    .filter((item) => item.toLowerCase().includes(deferredQuery.toLowerCase()))
    .slice(0, 20);
  return (
    <div className="demo-section">
      <input
        value={query}
        onChange={(event) => {
          const next = event.target.value;
          setQuery(next);
          startTransition(() => {});
        }}
        placeholder="Lọc 4.000 mục..."
      />
      {isPending && <span style={{ marginLeft: 8 }}>Đang cập nhật...</span>}
      <p>
        Query hiển thị: {deferredQuery || "(trống)"} | {filtered.length} kết quả
        mẫu
      </p>
    </div>
  );
}

// TODO 1: Hoàn thiện hook `useSearch(query)`:
//   - query rỗng -> state idle
//   - mỗi query mới: tạo AbortController, set loading, gọi fakeSearch(query, signal)
//   - success set data; AbortError thì bỏ qua; lỗi khác set error
//   - cleanup phải abort request trước đó
function useSearch(query: string): AsyncState<string[]> {
  const [state, setState] = useState<AsyncState<string[]>>({ status: "idle" });
  useEffect(() => {
    // TODO: xử lý query + AbortController + cleanup
  }, [query]);
  return state;
}

function DemoUseSearch() {
  const [query, setQuery] = useState("");
  const state = useSearch(query);
  return (
    <div className="demo-section">
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Tìm React..."
      />
      {state.status === "idle" && <p>Nhập từ khoá</p>}
      {state.status === "loading" && <p>Đang tải...</p>}
      {state.status === "error" && <p role="alert">{state.message}</p>}
      {state.status === "success" && (
        <ul>
          {state.data.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

// TODO 2: Viết hook `useDebouncedValue<T>(value, delay)` bằng useEffect + setTimeout.
//   Khi value thay đổi liên tục, return value chỉ cập nhật sau delay ms.
function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    // TODO: timer + cleanup
  }, [value, delay]);
  return debounced;
}

function DemoDebounce() {
  const [value, setValue] = useState("");
  const debounced = useDebouncedValue(value, 300);
  return (
    <div className="demo-section">
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Debounce 300ms"
      />
      <p>Ngay lập tức: {value || "(trống)"}</p>
      <p>Đã debounce: {debounced || "(trống)"}</p>
    </div>
  );
}

// TODO 3: Viết `useAsync<T>(loader, deps)` tổng quát hơn useSearch:
//   loader nhận AbortSignal và trả Promise<T>; hook trả AsyncState<T>.
//   Dùng requestId/cleanup để request cũ không thể ghi đè request mới.
function useAsync<T>(
  loader: (signal: AbortSignal) => Promise<T>,
  deps: React.DependencyList,
): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ status: "idle" });
  useEffect(() => {
    // TODO: AbortController, loading, loader, success/error, cleanup
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}

export function Bai16AsyncConcurrency() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [
      {
        mota: "useSearch render state idle ban đầu",
        ok: !!document
          .querySelector("#search-async p")
          ?.textContent?.includes("Nhập từ khoá"),
      },
      {
        mota: "useDebouncedValue render được",
        ok: !!document.querySelector("#debounce-async p"),
      },
      {
        mota: "Concurrency demo có useDeferredValue UI",
        ok: !!document.querySelector("#concurrency-async input"),
      },
    ];
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 16: Async Effect & Concurrency</h1>
      <p className="ly-thuyet">
        Effect cần cleanup. Với request, huỷ request cũ bằng{" "}
        <code>AbortController</code>; với update nặng, dùng{" "}
        <code>startTransition</code>/<code>useDeferredValue</code> để giữ input
        responsive. Không để request cũ commit dữ liệu sau request mới.
      </p>
      <h2>Demo concurrency</h2>
      <div id="concurrency-async">
        <VidyuConcurrency />
      </div>
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> useSearch có abort và xử lý AsyncState.
      </p>
      <div id="search-async">
        <DemoUseSearch />
      </div>
      <p>
        <strong>TODO 2:</strong> useDebouncedValue generic.
      </p>
      <div id="debounce-async">
        <DemoDebounce />
      </div>
      <p>
        <strong>TODO 3:</strong> useAsync generic với dependency injection
        loader.
      </p>
      <div className="demo-section">
        <p>
          Đọc contract trong code và tự mở rộng DemoUseSearch để dùng useAsync.
        </p>
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm cấu trúc
      </button>
      <KiemTra results={results} />
    </div>
  );
}

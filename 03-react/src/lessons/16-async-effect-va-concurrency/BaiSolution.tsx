// ĐÁP ÁN — Bài 16: Async Effect, Cancellation và React Concurrency
import { useDeferredValue, useEffect, useState, useTransition } from "react";
import { KiemTra } from "../../KiemTra.js";

type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function fakeSearch(query: string, signal: AbortSignal): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(
      () =>
        resolve(
          ["React", "Reducer", "Ref", "Render", "Router"].filter((item) =>
            item.toLowerCase().includes(query.toLowerCase()),
          ),
        ),
      80,
    );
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
          startTransition(() => setQuery(next));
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

function useSearch(query: string): AsyncState<string[]> {
  const [state, setState] = useState<AsyncState<string[]>>({ status: "idle" });
  useEffect(() => {
    if (!query.trim()) {
      setState({ status: "idle" });
      return;
    }
    const controller = new AbortController();
    setState({ status: "loading" });
    fakeSearch(query, controller.signal)
      .then((data) => setState({ status: "success", data }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        setState({
          status: "error",
          message:
            error instanceof Error ? error.message : "Lỗi không xác định",
        });
      });
    return () => controller.abort();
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

function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer);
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

function useAsync<T>(
  loader: (signal: AbortSignal) => Promise<T>,
  deps: React.DependencyList,
): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ status: "idle" });
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setState({ status: "loading" });
    loader(controller.signal)
      .then((data) => {
        if (active) setState({ status: "success", data });
      })
      .catch((error: unknown) => {
        if (
          !active ||
          (error instanceof DOMException && error.name === "AbortError")
        )
          return;
        setState({
          status: "error",
          message:
            error instanceof Error ? error.message : "Lỗi không xác định",
        });
      });
    return () => {
      active = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}

export function Bai16AsyncConcurrency() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    setResults([
      {
        mota: "useSearch có trạng thái idle ban đầu",
        ok: !!document
          .querySelector("#search-async-s p")
          ?.textContent?.includes("Nhập từ khoá"),
      },
      {
        mota: "useDebouncedValue render được",
        ok: !!document.querySelector("#debounce-async-s p"),
      },
      {
        mota: "useDeferredValue demo render được",
        ok: !!document.querySelector("#concurrency-async-s input"),
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 16: Async Effect & Concurrency (ĐÁP ÁN)</h1>
      <div id="concurrency-async-s">
        <VidyuConcurrency />
      </div>
      <div id="search-async-s">
        <DemoUseSearch />
      </div>
      <div id="debounce-async-s">
        <DemoDebounce />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm cấu trúc
      </button>
      <KiemTra results={results} />
    </div>
  );
}

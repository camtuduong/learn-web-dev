// ============================================================
// Bài 18: Error Boundary và Suspense
// ------------------------------------------------------------
// 📖 Error Boundary là ranh giới an toàn của UI. Lỗi trong render
//   của một component con không nên làm trắng toàn bộ ứng dụng;
//   boundary bắt lỗi và render fallback có nút thử lại. Lưu ý:
//   Error Boundary hiện được viết bằng class component; try/catch
//   quanh JSX không bắt được lỗi trong render bất đồng bộ.
//
//   Suspense không phải error boundary. Suspense xử lý trạng thái
//   "chưa sẵn sàng" (component/data đang chờ) bằng fallback; Error
//   Boundary xử lý trạng thái "đã thất bại". Hai ranh giới thường
//   được đặt cùng nhau ở route/page level.
// ============================================================

import { Component, Suspense, lazy, useState, type ReactNode } from "react";
import { KiemTra } from "../../KiemTra.js";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
  resetKey?: string | number;
}
interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

// TODO 1: Hoàn thiện ErrorBoundary:
//   - state ban đầu {hasError:false,message:""}
//   - static getDerivedStateFromError(error): {hasError:true,message:error.message}
//   - componentDidCatch(error, info): console.error(error, info.componentStack)
//   - render fallback khi hasError, ngược lại children
//   - khi resetKey thay đổi, componentDidUpdate reset hasError=false
class HocErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: "" };
  // TODO: thêm static getDerivedStateFromError
  // TODO: thêm componentDidCatch
  // TODO: thêm componentDidUpdate(prevProps)
  render() {
    // TODO: if hasError return fallback, else return children
    return this.props.children;
  }
}

function BuggyWidget({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) throw new Error("Widget gặp lỗi render");
  return <p data-testid="healthy-widget">✅ Widget đang hoạt động</p>;
}

function DemoErrorBoundary() {
  const [shouldThrow, setShouldThrow] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  return (
    <div className="demo-section">
      <HocErrorBoundary
        resetKey={resetKey}
        fallback={
          <div role="alert">
            <p>Đã có lỗi trong widget.</p>
            <button
              className="btn"
              onClick={() => {
                setShouldThrow(false);
                setResetKey((key) => key + 1);
              }}
            >
              Thử lại
            </button>
          </div>
        }
      >
        <BuggyWidget shouldThrow={shouldThrow} />
      </HocErrorBoundary>
      <button className="btn danger" onClick={() => setShouldThrow(true)}>
        Làm widget lỗi
      </button>
    </div>
  );
}

// Resource pattern tối giản: read() throw Promise khi pending, throw Error khi lỗi.
function taoResource<T>(promise: Promise<T>) {
  let status: "pending" | "success" | "error" = "pending";
  let value: T;
  let error: unknown;
  const suspender = promise.then(
    (result) => {
      status = "success";
      value = result;
    },
    (reason) => {
      status = "error";
      error = reason;
    },
  );
  return {
    read(): T {
      if (status === "pending") throw suspender;
      if (status === "error") throw error;
      return value;
    },
  };
}
const resourceMau = taoResource(
  new Promise<string>((resolve) =>
    window.setTimeout(() => resolve("Dữ liệu đã sẵn sàng"), 500),
  ),
);
function DataSuspense() {
  const data = resourceMau.read();
  return <p data-testid="suspense-data">✅ {data}</p>;
}

// TODO 2: Tạo một component lazy bằng `lazy(() => import(...))` hoặc dùng
//   resource pattern trên để render trong <Suspense fallback={...}>.
const LazyCard = lazy(async () => ({
  default: function LazyCardComponent() {
    return <p>✅ Component lazy đã tải</p>;
  },
}));

// TODO 3: Viết `KhungAnToan({ children })` kết hợp ErrorBoundary + Suspense,
//   fallback loading là "Đang tải...", fallback lỗi là "Không thể hiển thị".
function KhungAnToan({ children }: { children: ReactNode }) {
  // TODO
  return <>{children}</>;
}

export function Bai18ErrorBoundarySuspense() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [
      {
        mota: "ErrorBoundary ban đầu render child bình thường",
        ok: !!document.querySelector('[data-testid="healthy-widget"]'),
      },
      {
        mota: "Suspense có fallback/loading hoặc data",
        ok:
          document.body.textContent?.includes("Đang tải") === true ||
          document.body.textContent?.includes("Dữ liệu đã sẵn sàng") === true,
      },
      {
        mota: "KhungAnToan render được",
        ok: !!document.querySelector("#safe-frame"),
      },
    ];
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 18: Error Boundary & Suspense</h1>
      <p className="ly-thuyet">
        Error Boundary bắt lỗi render; Suspense hiển thị fallback khi UI/data
        đang pending. Đặt cả hai ở ranh giới route/page để cô lập lỗi. Error
        Boundary không bắt lỗi event handler hoặc async callback, các lỗi đó cần
        tự xử lý.
      </p>
      <h2>Demo Error Boundary</h2>
      <DemoErrorBoundary />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> Hoàn thiện class <code>HocErrorBoundary</code>.
      </p>
      <p>
        <strong>TODO 2:</strong> Render lazy component và resource trong
        Suspense.
      </p>
      <p>
        <strong>TODO 3:</strong> Kết hợp 2 boundary thành{" "}
        <code>KhungAnToan</code>.
      </p>
      <div id="safe-frame">
        <KhungAnToan>
          <Suspense fallback={<p>Đang tải...</p>}>
            <DataSuspense />
            <LazyCard />
          </Suspense>
        </KhungAnToan>
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm boundary
      </button>
      <KiemTra results={results} />
    </div>
  );
}

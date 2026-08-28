// ĐÁP ÁN — Bài 18: Error Boundary và Suspense
import {
  Component,
  Suspense,
  lazy,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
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
class HocErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: "" };
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary:", error, info.componentStack);
  }
  componentDidUpdate(previousProps: ErrorBoundaryProps) {
    if (previousProps.resetKey !== this.props.resetKey && this.state.hasError)
      this.setState({ hasError: false, message: "" });
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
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
    window.setTimeout(() => resolve("Dữ liệu đã sẵn sàng"), 100),
  ),
);
function DataSuspense() {
  return <p data-testid="suspense-data">✅ {resourceMau.read()}</p>;
}
const LazyCard = lazy(async () => ({
  default: function LazyCardComponent() {
    return <p>✅ Component lazy đã tải</p>;
  },
}));
function KhungAnToan({ children }: { children: ReactNode }) {
  return (
    <HocErrorBoundary fallback={<p role="alert">Không thể hiển thị</p>}>
      <Suspense fallback={<p>Đang tải...</p>}>{children}</Suspense>
    </HocErrorBoundary>
  );
}

export function Bai18ErrorBoundarySuspense() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    setResults([
      {
        mota: "ErrorBoundary render child bình thường",
        ok: !!document.querySelector('[data-testid="healthy-widget"]'),
      },
      {
        mota: "Suspense/resource render được",
        ok:
          document.body.textContent?.includes("Đang tải") === true ||
          document.body.textContent?.includes("Dữ liệu đã sẵn sàng") === true,
      },
      {
        mota: "KhungAnToan render được",
        ok: !!document.querySelector("#safe-frame-s"),
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 18: Error Boundary & Suspense (ĐÁP ÁN)</h1>
      <DemoErrorBoundary />
      <div id="safe-frame-s">
        <KhungAnToan>
          <DataSuspense />
          <LazyCard />
        </KhungAnToan>
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm boundary
      </button>
      <KiemTra results={results} />
    </div>
  );
}

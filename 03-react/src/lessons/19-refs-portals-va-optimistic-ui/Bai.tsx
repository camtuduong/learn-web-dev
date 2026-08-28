// ============================================================
// Bài 19: Refs nâng cao, Portal, Accessibility và Optimistic UI
// ------------------------------------------------------------
// 📖 React không cấm DOM API; nó quy định ranh giới nên dùng:
//   - Render declarative là mặc định.
//   - ref dùng cho focus, selection, đo kích thước hoặc imperative API
//     của widget; không dùng ref để thay state cần hiển thị.
//   - createPortal render modal vào document.body nhưng vẫn giữ context
//     và event bubbling theo cây React.
//   - useId tạo id ổn định để nối label/input, tránh random id mỗi render.
//   - useOptimistic cho UI phản hồi ngay trước khi server xác nhận; phải
//     có chiến lược khi request fail (rollback/toast/retry).
// ============================================================

import { createPortal } from "react-dom";
import {
  useId,
  useImperativeHandle,
  useOptimistic,
  useRef,
  useState,
  useTransition,
  forwardRef,
  type ReactNode,
} from "react";
import { KiemTra } from "../../KiemTra.js";

interface InputController {
  focus: () => void;
  clear: () => void;
  value: () => string;
}

// TODO 1: Hoàn thiện component forwardRef để expose imperative API focus/clear/value.
const InputDieuKhien = forwardRef<InputController, { placeholder?: string }>(
  function InputDieuKhien({ placeholder }, ref) {
    const inputRef = useRef<HTMLInputElement>(null);
    // TODO: useImperativeHandle(ref, () => ({ focus, clear, value }), [])
    useImperativeHandle(
      ref,
      () => ({
        focus: () => inputRef.current?.focus(),
        clear: () => undefined,
        value: () => inputRef.current?.value ?? "",
      }),
      [],
    );
    return <input ref={inputRef} placeholder={placeholder} />;
  },
);

function DemoRefImperative() {
  const controller = useRef<InputController>(null);
  return (
    <div className="demo-section">
      <InputDieuKhien
        ref={controller}
        placeholder="Input điều khiển bằng ref"
      />
      <button
        className="btn outline"
        style={{ marginLeft: 8 }}
        onClick={() => controller.current?.focus()}
      >
        Focus
      </button>
      <button
        className="btn outline"
        style={{ marginLeft: 8 }}
        onClick={() => controller.current?.clear()}
      >
        Clear
      </button>
    </div>
  );
}

// TODO 2: Dùng useId để viết component `Field`:
//   tạo id ổn định, label htmlFor nối với input id, hỗ trợ aria-describedby cho hint.
function Field({ label, hint }: { label: string; hint: string }) {
  const id = useId();
  // TODO: return label + input id={id} aria-describedby={`${id}-hint`} + small id={`${id}-hint`}
  return (
    <div className="demo-section">
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-describedby={`${id}-hint`} />
      <small id={`${id}-hint`}>{hint}</small>
    </div>
  );
}

function Modal({
  children,
  onClose,
}: {
  children: ReactNode;
  onClose: () => void;
}) {
  return createPortal(
    <div
      role="presentation"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.35)",
        display: "grid",
        placeItems: "center",
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        style={{
          background: "white",
          padding: 24,
          borderRadius: 8,
          minWidth: 280,
        }}
        onClick={(event) => event.stopPropagation()}
      >
        {children}
        <button className="btn" onClick={onClose}>
          Đóng
        </button>
      </div>
    </div>,
    document.body,
  );
}

function DemoPortal() {
  const [open, setOpen] = useState(false);
  return (
    <div className="demo-section">
      <button className="btn" onClick={() => setOpen(true)}>
        Mở modal Portal
      </button>
      {open && (
        <Modal onClose={() => setOpen(false)}>
          <h3>Modal nằm ngoài main DOM</h3>
          <p>Nhưng vẫn thuộc cây React.</p>
        </Modal>
      )}
    </div>
  );
}

// TODO 3: Hoàn thiện `DemoOptimistic` dùng useOptimistic:
//   - likes là state thật
//   - optimisticLikes hiển thị ngay khi bấm
//   - giả lập request 300ms, nếu thành công tăng likes thật
//   - trong lúc chờ disable nút hoặc hiện pending
function DemoOptimistic() {
  const [likes, setLikes] = useState(0);
  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    likes,
    (current, increment: number) => current + increment,
  );
  const [pending, setPending] = useState(false);
  const [isPending, startTransition] = useTransition();
  async function like() {
    // TODO: setPending(true), addOptimisticLike(1), await Promise, setLikes, finally pending false
    startTransition(async () => {
      setPending(true);
      addOptimisticLike(1);
      await Promise.resolve();
      setLikes((current) => current + 1);
      setPending(false);
    });
  }
  return (
    <div className="demo-section">
      <p>
        ❤️ {optimisticLikes} lượt thích {pending && "(đang lưu...)"}
      </p>
      <button className="btn" onClick={like} disabled={pending || isPending}>
        Thích
      </button>
    </div>
  );
}

export function Bai19RefsPortalsOptimistic() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const input = document.querySelector("#field-advanced input");
    setResults([
      {
        mota: "InputController render input",
        ok: !!document.querySelector("#ref-advanced input"),
      },
      {
        mota: "Field có input và label",
        ok: !!input && !!document.querySelector("#field-advanced label"),
      },
      {
        mota: "Optimistic UI render counter",
        ok: !!document.querySelector("#optimistic-advanced p"),
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 19: Refs, Portal & Optimistic UI</h1>
      <p className="ly-thuyet">
        Dùng ref cho imperative escape hatch có chủ đích; <code>useId</code> cho
        accessibility; <code>createPortal</code> cho modal/tooltip;{" "}
        <code>useOptimistic</code> cho phản hồi tức thì nhưng luôn nghĩ đến
        rollback khi server thất bại.
      </p>
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> Expose focus/clear/value bằng{" "}
        <code>useImperativeHandle</code>.
      </p>
      <div id="ref-advanced">
        <DemoRefImperative />
      </div>
      <p>
        <strong>TODO 2:</strong> Nối label/input/hint bằng <code>useId</code>.
      </p>
      <div id="field-advanced">
        <Field label="Email" hint="Dùng email công việc" />
      </div>
      <p>
        <strong>TODO 3:</strong> Like optimistic.
      </p>
      <div id="optimistic-advanced">
        <DemoOptimistic />
      </div>
      <p>
        <strong>Portal:</strong> mở modal để quan sát DOM trực tiếp.
      </p>
      <DemoPortal />
      <button className="btn" onClick={chamDiem}>
        Chấm điểm cấu trúc
      </button>
      <KiemTra results={results} />
    </div>
  );
}

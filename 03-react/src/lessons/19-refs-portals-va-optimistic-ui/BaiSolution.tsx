// ĐÁP ÁN — Bài 19: Refs nâng cao, Portal, Accessibility và Optimistic UI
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
const InputDieuKhien = forwardRef<InputController, { placeholder?: string }>(
  function InputDieuKhien({ placeholder }, ref) {
    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(
      ref,
      () => ({
        focus: () => inputRef.current?.focus(),
        clear: () => {
          if (inputRef.current) inputRef.current.value = "";
        },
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
function Field({ label, hint }: { label: string; hint: string }) {
  const id = useId();
  return (
    <div className="demo-section">
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-describedby={`${id}-hint`} />
      <small id={`${id}-hint`} style={{ display: "block" }}>
        {hint}
      </small>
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
function DemoOptimistic() {
  const [likes, setLikes] = useState(0);
  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    likes,
    (current: number, increment: number) => current + increment,
  );
  const [pending, setPending] = useState(false);
  const [isPending, startTransition] = useTransition();
  async function like() {
    startTransition(async () => {
      setPending(true);
      addOptimisticLike(1);
      try {
        await new Promise((resolve) => window.setTimeout(resolve, 300));
        setLikes((current) => current + 1);
      } finally {
        setPending(false);
      }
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
    setResults([
      {
        mota: "InputController render input",
        ok: !!document.querySelector("#ref-advanced-s input"),
      },
      {
        mota: "Field có label liên kết input",
        ok: !!document.querySelector("#field-advanced-s label[for]"),
      },
      {
        mota: "Optimistic UI render counter",
        ok: !!document.querySelector("#optimistic-advanced-s p"),
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 19: Refs, Portal & Optimistic UI (ĐÁP ÁN)</h1>
      <div id="ref-advanced-s">
        <DemoRefImperative />
      </div>
      <div id="field-advanced-s">
        <Field label="Email" hint="Dùng email công việc" />
      </div>
      <div id="optimistic-advanced-s">
        <DemoOptimistic />
      </div>
      <DemoPortal />
      <button className="btn" onClick={chamDiem}>
        Chấm điểm cấu trúc
      </button>
      <KiemTra results={results} />
    </div>
  );
}

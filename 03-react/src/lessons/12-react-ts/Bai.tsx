// Bài 12: React + TypeScript
import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

// ---- Vì sao TypeScript trong React? ----
// Props có kiểu giúp VS Code gợi ý autocomplete và bắt lỗi trước khi chạy.
// Ví dụ: nếu bạn truyền số vào prop đang chờ string, TS báo lỗi ngay.

// ---- Ví dụ đã viết sẵn ----
interface NutXacNhanProps {
  nhan: string;
  loai?: "success" | "danger" | "warning"; // literal union
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
}

function NutXacNhan({
  nhan,
  loai = "success",
  onClick,
  disabled = false,
}: NutXacNhanProps) {
  const mau: Record<typeof loai, string> = {
    success: "#16a34a",
    danger: "#dc2626",
    warning: "#d97706",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: mau[loai],
        color: "white",
        border: "none",
        borderRadius: 6,
        padding: "7px 14px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {nhan}
    </button>
  );
}

function ViduyTS() {
  const [thongBao, setThongBao] = useState("");
  return (
    <div
      className="demo-section"
      style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
    >
      <NutXacNhan
        nhan="Lưu"
        loai="success"
        onClick={() => setThongBao("Đã lưu!")}
      />
      <NutXacNhan
        nhan="Xoá"
        loai="danger"
        onClick={() => setThongBao("Đã xoá!")}
      />
      <NutXacNhan
        nhan="Cảnh báo"
        loai="warning"
        onClick={() => setThongBao("Cảnh báo!")}
      />
      <NutXacNhan nhan="Disabled" loai="success" disabled onClick={() => {}} />
      {thongBao && <p>{thongBao}</p>}
    </div>
  );
}

// ---- Bài tập ----

// TODO 1: Định nghĩa interface `TheDuLieuProps` có:
//   - tieuDe: string
//   - soLuong: number
//   - donVi?: string (tuỳ chọn, mặc định "")
//   - xu_huong?: "len" | "xuong" | "khongdoi" (literal union, tuỳ chọn)
// Rồi viết component `TheDuLieu` hiển thị tiêu đề, số lượng + đơn vị, và mũi tên
// ↑ (xanh) nếu xu_huong là "len", ↓ (đỏ) nếu "xuong", → (vàng) nếu "khongdoi"
interface TheDuLieuProps {
  tieuDe: string;
  soLuong: number;
  donVi?: string;
  xu_huong?: "len" | "xuong" | "khongdoi";
}
function TheDuLieu(_props: TheDuLieuProps) {
  // TODO: viết JSX ở đây
  return <div className="demo-section">Chưa cài đặt</div>;
}

// TODO 2: Viết generic component `DanhSachCoKieu<T>` nhận:
//   - items: T[]
//   - renderItem: (item: T, index: number) => React.ReactNode
//   - keySelector: (item: T) => string | number (hàm lấy key)
// Component này render <ul> với items.map(...)
function DanhSachCoKieu<T>(_props: {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keySelector: (item: T) => string | number;
}) {
  // TODO: return <ul>{ _props.items.map((item, i) => <li key={_props.keySelector(item)}>{_props.renderItem(item, i)}</li>) }</ul>
  return (
    <ul>
      <li>Chưa cài đặt</li>
    </ul>
  );
}

// TODO 3: Viết hàm `xuLyChangeInput` có kiểu tường minh:
//   (e: React.ChangeEvent<HTMLInputElement>) => void
//   Hàm này nhận sự kiện, đọc e.target.value và in ra console
function xuLyChangeInput(_e: React.ChangeEvent<HTMLInputElement>): void {
  // TODO: console.log("Giá trị:", _e.target.value);
}

// ---- Kiểm tra ----
export function Bai12ReactTS() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [];
    r.push({
      mota: "TheDuLieu render được (không còn 'Chưa cài đặt')",
      ok: !document
        .querySelector("#t-thedulieus")
        ?.textContent?.includes("Chưa cài đặt"),
    });
    r.push({
      mota: "DanhSachCoKieu render <ul> với đủ <li>",
      ok:
        (document.querySelector("#t-dsck ul")?.querySelectorAll("li").length ??
          0) > 0 &&
        !document
          .querySelector("#t-dsck")
          ?.textContent?.includes("Chưa cài đặt"),
    });
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 12: React + TypeScript</h1>
      <p className="ly-thuyet">
        Props được khai báo bằng <code>interface Props</code> trước component.
        Generic component:{" "}
        <code>{"function Comp<T>({ items }: { items: T[] })"}</code>. Kiểu sự
        kiện React: <code>{"React.ChangeEvent<HTMLInputElement>"}</code>,{" "}
        <code>{"React.MouseEvent<HTMLButtonElement>"}</code>...
      </p>
      <h2>Demo</h2>
      <ViduyTS />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> Hoàn thiện TheDuLieu với TypeScript props
      </p>
      <TheDuLieu
        tieuDe="Người dùng"
        soLuong={1284}
        donVi="người"
        xu_huong="len"
      />
      <p>
        <strong>TODO 2:</strong> Hoàn thiện DanhSachCoKieu generic component
      </p>
      <DanhSachCoKieu
        items={[
          { id: 1, ten: "An" },
          { id: 2, ten: "Bình" },
        ]}
        renderItem={(item) => <span>{item.ten}</span>}
        keySelector={(item) => item.id}
      />
      <p>
        <strong>TODO 3:</strong> Gắn xuLyChangeInput vào input bên dưới và mở
        Console để kiểm tra
      </p>
      <input
        type="text"
        placeholder="Gõ để kiểm tra xuLyChangeInput..."
        onChange={xuLyChangeInput}
      />
      <div style={{ display: "none" }}>
        <div id="t-thedulieus">
          <TheDuLieu tieuDe="Test" soLuong={10} />
        </div>
        <div id="t-dsck">
          <DanhSachCoKieu
            items={[{ id: 1, ten: "X" }]}
            renderItem={(i) => i.ten}
            keySelector={(i) => i.id}
          />
        </div>
      </div>
      <button className="btn" style={{ marginTop: 8 }} onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

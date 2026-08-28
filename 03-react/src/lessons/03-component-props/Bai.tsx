// ============================================================
// Bài 03: Component & Props
// ------------------------------------------------------------
// 📖 Vì sao Component?
//   Component là "viên gạch" xây dựng UI trong React. Giống hàm JS,
//   mỗi component nhận đầu vào (Props) và trả về JSX (giao diện).
//   Điểm mạnh: bạn viết 1 component <NutBam>, rồi tái sử dụng ở
//   nhiều nơi với props khác nhau — thay vì copy-paste HTML.
//   Đây là lý do fastchat-frontend có hàng chục component tái sử dụng
//   trong thư mục components/ (sidebar, button, avatar...).
// ============================================================

import { KiemTra } from "../../KiemTra.js";
import { useState } from "react";

// ------------------------------------------------------------
// 1. Ví dụ đã viết sẵn — đọc và hiểu cú pháp
// ------------------------------------------------------------

// Định nghĩa kiểu Props bằng interface (TypeScript)
interface TheThanhVienProps {
  ten: string;
  chucVu: string;
  anhUrl?: string; // tuỳ chọn
}

// Component nhận props bằng destructuring — cách viết phổ biến nhất
function TheThanhVien({ ten, chucVu, anhUrl }: TheThanhVienProps) {
  return (
    <div
      className="demo-section"
      style={{ display: "inline-block", marginRight: 8 }}
    >
      {anhUrl && (
        <img
          src={anhUrl}
          alt={ten}
          style={{ width: 40, height: 40, borderRadius: "50%" }}
        />
      )}
      <strong>{ten}</strong>
      <p style={{ margin: 0, fontSize: "0.85rem", color: "#666" }}>{chucVu}</p>
    </div>
  );
}

// Dùng lại component nhiều lần với props khác nhau:
function ViduyComponent() {
  return (
    <div>
      <TheThanhVien ten="An" chucVu="Frontend Developer" />
      <TheThanhVien ten="Bình" chucVu="Backend Developer" />
      <TheThanhVien ten="Chi" chucVu="UI/UX Designer" />
    </div>
  );
}

// ------------------------------------------------------------
// 2. Bài tập (tìm TODO và hoàn thiện)
// ------------------------------------------------------------

// TODO 1: Định nghĩa interface `NhanVatProps` có: ten (string), lop (number), diem (number)
//   rồi viết component `NhanVat` nhận props đó, hiển thị:
//   <div><h4>{ten}</h4><p>Lớp {lop} — Điểm: {diem}</p></div>
interface NhanVatProps {
  ten: string;
  lop: number;
  diem: number;
}
function NhanVat(_props: NhanVatProps) {
  // TODO: viết JSX ở đây (xoá dòng return này)
  return <div>Chưa cài đặt</div>;
}

// TODO 2: Viết component `NutHanh(props: {nhan: string, mauSac?: string, onClick: () => void})`
//   render <button> với nội dung `nhan` và màu nền `mauSac` (mặc định "#2563eb"),
//   khi click thì gọi onClick
interface NutHanhProps {
  nhan: string;
  mauSac?: string;
  onClick: () => void;
}
function NutHanh(_props: NutHanhProps) {
  // TODO: viết JSX ở đây
  return <button>Chưa cài đặt</button>;
}

// TODO 3: Viết component `TheThongKe(props: {tieuDe: string, soLuong: number})`
//   trả về 1 div với tieuDe nhỏ ở trên, soLuong to ở dưới, kiểu "thẻ stat"
function TheThongKe(_props: { tieuDe: string; soLuong: number }) {
  // TODO: viết JSX ở đây
  return <div>Chưa cài đặt</div>;
}

// ------------------------------------------------------------
// 3. Khu vực kiểm tra
// ------------------------------------------------------------
export function Bai03ComponentProps() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  const [nutDaBam, setNutDaBam] = useState(false);

  function chamDiem() {
    const r = [];

    const h4 = document.querySelector("#test-nhanvat h4");
    const p = document.querySelector("#test-nhanvat p");
    r.push({
      mota: "NhanVat có <h4> với tên 'Đường'",
      ok: h4?.textContent === "Đường",
      chiTiet: h4?.textContent ?? undefined,
    });
    r.push({
      mota: "NhanVat có <p> với lớp và điểm",
      ok: !!p?.textContent?.includes("12") && !!p?.textContent?.includes("9"),
      chiTiet: p?.textContent ?? undefined,
    });

    r.push({
      mota: "NutHanh gọi onClick khi click",
      ok: nutDaBam,
      chiTiet: nutDaBam ? undefined : "Bấm nút 'Test NutHanh' trước",
    });

    const theEl = document.querySelector("#test-thethongke");
    r.push({
      mota: "TheThongKe render được (không còn 'Chưa cài đặt')",
      ok: !theEl?.textContent?.includes("Chưa cài đặt"),
      chiTiet: theEl?.textContent ?? undefined,
    });

    setResults(r);
  }

  return (
    <div>
      <h1>Bài 03: Component & Props</h1>
      <p className="ly-thuyet">
        Component = hàm JS nhận <strong>Props</strong> và trả về JSX. Tái sử
        dụng bằng cách gọi như thẻ HTML:{" "}
        <code>{"<TheThanhVien ten='An' />"}</code>. Dùng TypeScript interface để
        khai báo kiểu props cho autocomplete và type-safety.
      </p>

      <h2>Demo</h2>
      <ViduyComponent />

      <h2>Bài tập</h2>
      <div style={{ display: "none" }}>
        <div id="test-nhanvat">
          <NhanVat ten="Đường" lop={12} diem={9} />
        </div>
        <div id="test-thethongke">
          <TheThongKe tieuDe="Tin nhắn" soLuong={42} />
        </div>
      </div>

      <div className="demo-section">
        <p>
          <strong>TODO 1:</strong> Hoàn thiện <code>NhanVat</code> — hiển thị
          tên, lớp, điểm.
        </p>
        <p>
          <strong>TODO 2:</strong> Hoàn thiện <code>NutHanh</code> — button nhận
          onClick từ props.
        </p>
        <p>
          <strong>TODO 3:</strong> Hoàn thiện <code>TheThongKe</code> — thẻ hiển
          thị tiêu đề và số.
        </p>
        <div style={{ marginTop: 12 }}>
          <NutHanh nhan="Test NutHanh" onClick={() => setNutDaBam(true)} />
          {nutDaBam && (
            <span style={{ marginLeft: 8, color: "green" }}>✅ Đã bấm!</span>
          )}
        </div>
        <div style={{ marginTop: 12 }}>
          <TheThongKe tieuDe="Tin nhắn" soLuong={42} />
        </div>
      </div>

      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

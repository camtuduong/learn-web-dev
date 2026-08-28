// ============================================================
// Bài 02: JSX
// ------------------------------------------------------------
// 📖 Vì sao JSX tồn tại?
//   JSX (JavaScript XML) là cú pháp MỞ RỘNG cho JavaScript, cho
//   phép bạn viết cấu trúc trông giống HTML ngay bên trong file .js/.ts.
//   Trình biên dịch (Babel/SWC bên trong Vite) sẽ chuyển JSX thành
//   lời gọi `React.createElement(...)` thuần túy — JSX chỉ là cú pháp
//   đường, giúp code dễ đọc hơn thay vì viết createElement nối tiếp nhau.
//   Đây là lý do file này phải có đuôi .tsx (thay vì .ts) và cần
//   `import React from 'react'` (hoặc Vite/React 17+ tự inject sẵn).
// ============================================================

import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

// ------------------------------------------------------------
// 1. Ví dụ về JSX — đọc và chạy để hiểu trước khi làm bài tập
// ------------------------------------------------------------

// JSX Rule quan trọng:
// - Class HTML -> className (vì class là từ khoá JS)
// - Mọi biểu thức JS trong JSX đặt trong { }
// - Mọi tag phải đóng, kể cả thẻ tự đóng: <br /> <img />
// - Một component phải trả về MỘT phần tử gốc duy nhất (hoặc dùng <> fragment <>)

function VidyuJSX() {
  const ten = "Học viên";
  const diem = 9.5;
  const anhiDo = false;
  return (
    <div className="demo-section">
      <p>
        Xin chào, {ten}! Điểm: {diem}
      </p>
      {/* Điều kiện bằng && hoặc ternary */}
      {anhiDo && <p>Thêm dữ liệu...</p>}
      <p>{diem >= 8 ? "🌟 Xuất sắc!" : "Cố gắng thêm nhé!"}</p>
    </div>
  );
}

// ------------------------------------------------------------
// 2. Bài tập: hoàn thiện các component bên dưới (tìm TODO)
// ------------------------------------------------------------

// TODO 1: Viết component `TheGiaoThiep(props: {ten: string, tuoi: number})` trả về
//   1 thẻ <div> chứa <h3>{ten}</h3> và <p>Tuổi: {tuoi}</p>
function TheGiaoThiep({ ten, tuoi }: { ten: string; tuoi: number }) {
  return (
    <div>
      <h3>{ten}</h3>
      <p>Tuổi: {tuoi}</p>
    </div>
  );
}

// TODO 2: Viết component `NhanXetDiem(props: {diem: number})` trả về:
//   - Nếu diem >= 8: <p style={{ color: "green" }}>Giỏi</p>
//   - Nếu diem >= 5: <p style={{ color: "orange" }}>Trung bình</p>
//   - Ngược lại: <p style={{ color: "red" }}>Yếu</p>
function NhanXetDiem({ diem }: { diem: number }) {
  if (diem >= 8) return <p style={{ color: "green" }}>Giỏi</p>;
  if (diem >= 5) return <p style={{ color: "orange" }}>Trung bình</p>;
  return <p style={{ color: "red" }}>Yếu</p>;
}

// TODO 3: Viết component `DanhSachTen(props: {cacTen: string[]})` dùng .map() để
//   render một <ul> với mỗi tên là 1 <li key={ten}>{ten}</li>
function DanhSachTen({ cacTen }: { cacTen: string[] }) {
  return (
    <ul>
      {cacTen.map((ten) => (
        <li key={ten}>{ten}</li>
      ))}
    </ul>
  );
}

// ------------------------------------------------------------
// 3. Khu vực kiểm tra
// ------------------------------------------------------------
export function Bai02JSX() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);

  function chamDiem() {
    const r = [];

    // Kiểm tra TODO 1: TheGiaoThiep
    const el1 = document.querySelector("#test-giaothiep h3");
    const el2 = document.querySelector("#test-giaothiep p");
    r.push({
      mota: "TheGiaoThiep có <h3> với tên 'Minh'",
      ok: el1?.textContent === "Minh",
      chiTiet: el1?.textContent,
    });
    r.push({
      mota: "TheGiaoThiep có <p> với tuổi 22",
      ok: !!el2?.textContent?.includes("22"),
      chiTiet: el2?.textContent ?? undefined,
    });

    // Kiểm tra TODO 2: NhanXetDiem
    const el3 = document.querySelector("#test-gioigioi p");
    const el4 = document.querySelector("#test-trungbinh p");
    const el5 = document.querySelector("#test-yeu p");
    r.push({
      mota: "NhanXetDiem(9) hiển thị 'Giỏi'",
      ok: el3?.textContent === "Giỏi",
      chiTiet: el3?.textContent ?? undefined,
    });
    r.push({
      mota: "NhanXetDiem(6) hiển thị 'Trung bình'",
      ok: el4?.textContent === "Trung bình",
      chiTiet: el4?.textContent ?? undefined,
    });
    r.push({
      mota: "NhanXetDiem(3) hiển thị 'Yếu'",
      ok: el5?.textContent === "Yếu",
      chiTiet: el5?.textContent ?? undefined,
    });

    // Kiểm tra TODO 3: DanhSachTen
    const items = document.querySelectorAll("#test-danhsach li");
    r.push({
      mota: "DanhSachTen render đúng 3 mục <li>",
      ok: items.length === 3,
      chiTiet: `${items.length} li tìm thấy`,
    });
    r.push({
      mota: "DanhSachTen item đầu tiên = 'An'",
      ok: items[0]?.textContent === "An",
      chiTiet: items[0]?.textContent ?? undefined,
    });

    setResults(r);
  }

  return (
    <div>
      <h1>Bài 02: JSX</h1>
      <p className="ly-thuyet">
        JSX = JavaScript + XML-giống-HTML. Trình biên dịch chuyển nó thành{" "}
        <code>React.createElement()</code>. Rules: <code>className</code> thay{" "}
        <code>class</code>, biểu thức JS trong <code>{"{ }"}</code>, mọi tag
        phải đóng.
      </p>

      <h2>Demo</h2>
      <VidyuJSX />

      <h2>
        Bài tập (làm trong file <code>Bai.tsx</code>)
      </h2>

      {/* Khu vực render ẩn để kiểm tra — không cần đọc/hiểu phần này */}
      <div style={{ display: "none" }}>
        <div id="test-giaothiep">
          <TheGiaoThiep ten="Minh" tuoi={22} />
        </div>
        <div id="test-gioigioi">
          <NhanXetDiem diem={9} />
        </div>
        <div id="test-trungbinh">
          <NhanXetDiem diem={6} />
        </div>
        <div id="test-yeu">
          <NhanXetDiem diem={3} />
        </div>
        <div id="test-danhsach">
          <DanhSachTen cacTen={["An", "Bình", "Chi"]} />
        </div>
      </div>

      <div className="demo-section">
        <p>
          <strong>TODO 1:</strong> Hoàn thiện <code>TheGiaoThiep</code> — thêm
          h3 tên và p tuổi.
        </p>
        <p>
          <strong>TODO 2:</strong> Hoàn thiện <code>NhanXetDiem</code> —
          conditional rendering theo điểm.
        </p>
        <p>
          <strong>TODO 3:</strong> Hoàn thiện <code>DanhSachTen</code> — dùng{" "}
          <code>.map()</code> để render danh sách.
        </p>
      </div>

      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

// ĐÁP ÁN — Bài 02: JSX
// Xem file Bai.tsx để đọc lý thuyết + đề bài chi tiết.

import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

function TheGiaoThiep({ ten, tuoi }: { ten: string; tuoi: number }) {
  return (
    <div>
      <h3>{ten}</h3>
      <p>Tuổi: {tuoi}</p>
    </div>
  );
}

function NhanXetDiem({ diem }: { diem: number }) {
  if (diem >= 8) return <p style={{ color: "green" }}>Giỏi</p>;
  if (diem >= 5) return <p style={{ color: "orange" }}>Trung bình</p>;
  return <p style={{ color: "red" }}>Yếu</p>;
}

function DanhSachTen({ cacTen }: { cacTen: string[] }) {
  return (
    <ul>
      {cacTen.map((ten) => (
        <li key={ten}>{ten}</li>
      ))}
    </ul>
  );
}

export function Bai02JSX() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);

  function chamDiem() {
    const r = [];
    const el1 = document.querySelector("#test-giaothiep-s h3");
    const el2 = document.querySelector("#test-giaothiep-s p");
    r.push({
      mota: "TheGiaoThiep có <h3> với tên 'Minh'",
      ok: el1?.textContent === "Minh",
      chiTiet: el1?.textContent ?? undefined,
    });
    r.push({
      mota: "TheGiaoThiep có <p> với tuổi 22",
      ok: !!el2?.textContent?.includes("22"),
      chiTiet: el2?.textContent ?? undefined,
    });
    const el3 = document.querySelector("#test-gioigioi-s p");
    const el4 = document.querySelector("#test-trungbinh-s p");
    const el5 = document.querySelector("#test-yeu-s p");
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
    const items = document.querySelectorAll("#test-danhsach-s li");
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
      <h1>Bài 02: JSX (ĐÁP ÁN)</h1>
      <div style={{ display: "none" }}>
        <div id="test-giaothiep-s">
          <TheGiaoThiep ten="Minh" tuoi={22} />
        </div>
        <div id="test-gioigioi-s">
          <NhanXetDiem diem={9} />
        </div>
        <div id="test-trungbinh-s">
          <NhanXetDiem diem={6} />
        </div>
        <div id="test-yeu-s">
          <NhanXetDiem diem={3} />
        </div>
        <div id="test-danhsach-s">
          <DanhSachTen cacTen={["An", "Bình", "Chi"]} />
        </div>
      </div>
      <div className="demo-section">
        <TheGiaoThiep ten="Minh" tuoi={22} />
        <NhanXetDiem diem={9} />
        <DanhSachTen cacTen={["An", "Bình", "Chi"]} />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

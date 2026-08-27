// ĐÁP ÁN — Bài 13: Dự án Todo List React + TypeScript
// So sánh với bài 12 chặng 1 (app.solution.js):
// - JS thuần: phải gọi veLaiGiaoDien() mỗi lần state đổi
// - React: chỉ đổi state, React tự render lại
import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

interface CongViec {
  id: number;
  tieuDe: string;
  xong: boolean;
}

export function Bai13DuAnTodo() {
  const [danhSach, setDanhSach] = useState<CongViec[]>([
    { id: 1, tieuDe: "Học React", xong: true },
    { id: 2, tieuDe: "Làm dự án Todo", xong: false },
  ]);
  const [noiDungMoi, setNoiDungMoi] = useState("");
  const [idTiepTheo, setIdTiepTheo] = useState(3);

  function themCongViec(e: React.FormEvent) {
    e.preventDefault();
    if (!noiDungMoi.trim()) return;
    setDanhSach([
      ...danhSach,
      { id: idTiepTheo, tieuDe: noiDungMoi.trim(), xong: false },
    ]);
    setIdTiepTheo(idTiepTheo + 1);
    setNoiDungMoi("");
  }

  function toggleXong(id: number) {
    setDanhSach(
      danhSach.map((cv) => (cv.id === id ? { ...cv, xong: !cv.xong } : cv)),
    );
  }

  function xoaCongViec(id: number) {
    setDanhSach(danhSach.filter((cv) => cv.id !== id));
  }

  const soConLai = danhSach.filter((cv) => !cv.xong).length;

  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [];
    r.push({
      mota: "Render được danh sách công việc",
      ok: document.querySelectorAll(".todo-item").length > 0,
    });
    r.push({
      mota: "Hiển thị số việc còn lại",
      ok: !!document.querySelector(".so-con-lai")?.textContent,
    });
    setResults(r);
  }

  return (
    <div>
      <h1>📝 Bài 13: Todo List React+TS (ĐÁP ÁN)</h1>
      <form
        style={{ display: "flex", gap: 8, marginBottom: 16 }}
        onSubmit={themCongViec}
      >
        <input
          type="text"
          placeholder="Việc cần làm..."
          value={noiDungMoi}
          onChange={(e) => setNoiDungMoi(e.target.value)}
          style={{ flex: 1 }}
        />
        <button className="btn" type="submit">
          Thêm
        </button>
      </form>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {danhSach.map((cv) => (
          <li
            key={cv.id}
            className="todo-item"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <input
              type="checkbox"
              checked={cv.xong}
              onChange={() => toggleXong(cv.id)}
            />
            <span
              style={{
                flex: 1,
                textDecoration: cv.xong ? "line-through" : "none",
                opacity: cv.xong ? 0.5 : 1,
              }}
            >
              {cv.tieuDe}
            </span>
            <button
              className="btn danger"
              style={{ padding: "3px 10px", fontSize: "0.8rem" }}
              onClick={() => xoaCongViec(cv.id)}
            >
              Xoá
            </button>
          </li>
        ))}
      </ul>
      <p className="so-con-lai" style={{ color: "#666" }}>
        Còn <strong>{soConLai}</strong> việc chưa xong.
      </p>
      <button
        className="btn outline"
        style={{ marginTop: 8 }}
        onClick={chamDiem}
      >
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

// ============================================================
// Bài 13: Dự án Todo List — React + TypeScript (Bài tập lớn)
// ------------------------------------------------------------
// 📖 Đây là bài "payoff" của cả khoá học:
//   Bạn sẽ xây lại đúng Todo List bạn đã làm ở bài 12 chặng 1
//   (JS thuần + DOM), nhưng lần này bằng React + TypeScript.
//   Sau khi làm xong, hãy SO SÁNH 2 phiên bản:
//   - JS thuần: phải tự gọi `veLaiGiaoDien()` mỗi lần state thay đổi
//   - React: chỉ cần đổi state, React lo phần còn lại
//   Đó chính xác là lý do React ra đời năm 2013!
// ============================================================

import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

// ---- 1. Kiểu dữ liệu ----

// TODO 1: Định nghĩa interface `CongViec` có:
//   - id: number
//   - tieuDe: string
//   - xong: boolean
interface CongViec {
  // TODO: viết thuộc tính ở đây
}

// ---- 2. Component chính: TodoApp ----

// TODO 2-7: Hoàn thiện component TodoApp bên dưới
export function Bai13DuAnTodo() {
  // TODO 2: Khai báo state `danhSach: CongViec[]` (dùng useState, khởi tạo với 2 việc mẫu:
  //   { id: 1, tieuDe: "Học React", xong: true }
  //   { id: 2, tieuDe: "Làm dự án Todo", xong: false }
  const danhSach: CongViec[] = []; // <-- sửa thành useState(...)

  // TODO 3: Khai báo state `noiDungMoi: string` và `idTiepTheo: number` (bắt đầu từ 3)
  const noiDungMoi = "";
  const idTiepTheo = 3;
  void idTiepTheo; // tạm thời tránh warning unused

  // TODO 4: Viết hàm `themCongViec` — thêm công việc mới vào danhSach,
  //   chỉ thêm nếu noiDungMoi.trim() không rỗng
  function themCongViec(e: React.FormEvent) {
    e.preventDefault();
    // TODO: push vào danhSach + tăng idTiepTheo + xoá noiDungMoi
  }

  // TODO 5: Viết hàm `toggleXong(id: number)` — đảo ngược trường `xong`
  //   của công việc có id tương ứng (dùng .map() tạo mảng mới — KHÔNG sửa trực tiếp)
  function toggleXong(_id: number) {
    // TODO: setDanhSach(danhSach.map(cv => cv.id === _id ? {...cv, xong: !cv.xong} : cv));
  }

  // TODO 6: Viết hàm `xoaCongViec(id: number)` — xoá công việc có id (dùng .filter())
  function xoaCongViec(_id: number) {
    // TODO: setDanhSach(danhSach.filter(cv => cv.id !== _id));
  }

  // Tính số việc chưa xong (dùng .filter)
  const soConLai = 0; // TODO: danhSach.filter(cv => !cv.xong).length

  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [];
    r.push({
      mota: "Render được danh sách công việc ban đầu",
      ok: document.querySelectorAll(".todo-item").length > 0,
      chiTiet: `${document.querySelectorAll(".todo-item").length} items tìm thấy`,
    });
    r.push({
      mota: "Hiển thị đúng số việc còn lại",
      ok: !!document.querySelector(".so-con-lai")?.textContent,
    });
    setResults(r);
  }

  return (
    <div>
      <h1>📝 Bài 13: Dự án Todo List (React + TypeScript)</h1>
      <p className="ly-thuyet">
        So sánh với bài 12 chặng 1 (JS thuần): ở đây bạn chỉ cần thay đổi state
        — React tự động vẽ lại UI. Không cần gọi <code>veLaiGiaoDien()</code>{" "}
        thủ công nữa!
      </p>

      {/* TODO 7: Thay "Chưa cài đặt" bên dưới bằng JSX thật của Todo App:
        - Form với input + button "Thêm"
        - Số việc còn lại: "Còn <soConLai> việc chưa xong"
        - <ul> render danhSach.map(cv => ...)
          Mỗi item cần: checkbox (checked=xong, onChange=toggleXong),
          <span> tieuDe (có class todo-item, nếu xong thì gạch ngang),
          button "Xoá" (onClick=xoaCongViec)
      */}
      <div className="demo-section">
        <p>Chưa cài đặt — điền TODO 2-7 trong file này!</p>
      </div>

      <p className="so-con-lai">{soConLai} việc chưa xong</p>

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

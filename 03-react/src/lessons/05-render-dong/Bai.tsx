// Bài 05: Render động — danh sách .map() và conditional rendering
import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

const DANH_SACH_MAU = [
  { id: 1, ten: "An", diem: 9, xong: true },
  { id: 2, ten: "Bình", diem: 6, xong: false },
  { id: 3, ten: "Chi", diem: 4, xong: false },
  { id: 4, ten: "Dũng", diem: 8, xong: true },
];

// ---- Ví dụ đã viết sẵn ----
function BangDiemVidu() {
  return (
    <table style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th
            style={{
              textAlign: "left",
              padding: "4px 8px",
              borderBottom: "1px solid #ccc",
            }}
          >
            Tên
          </th>
          <th
            style={{
              textAlign: "left",
              padding: "4px 8px",
              borderBottom: "1px solid #ccc",
            }}
          >
            Điểm
          </th>
          <th
            style={{
              textAlign: "left",
              padding: "4px 8px",
              borderBottom: "1px solid #ccc",
            }}
          >
            Trạng thái
          </th>
        </tr>
      </thead>
      <tbody>
        {DANH_SACH_MAU.map((hocSinh) => (
          <tr key={hocSinh.id}>
            <td style={{ padding: "4px 8px" }}>{hocSinh.ten}</td>
            <td style={{ padding: "4px 8px" }}>{hocSinh.diem}</td>
            <td
              style={{
                padding: "4px 8px",
                color: hocSinh.xong ? "seagreen" : "crimson",
              }}
            >
              {hocSinh.xong ? "✅ Đã xong" : "⏳ Chưa xong"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ---- Bài tập ----

// TODO 1: Viết component `DanhSachCongViec({items: string[]})` render <ul>
//   với mỗi item là <li> có key. Nếu items rỗng, render <p>Danh sách trống</p>
function DanhSachCongViec({ items }: { items: string[] }) {
  // TODO: conditional rendering: nếu items.length === 0 trả về <p>Danh sách trống</p>
  // Ngược lại trả về <ul> với items.map(...)
  return (
    <ul>
      <li>Chưa cài đặt</li>
    </ul>
  );
}

// TODO 2: Viết component `LocHocSinhGioi` lấy DANH_SACH_MAU, lọc chỉ giữ học sinh
//   có diem >= 8, rồi render <ul> với tên + điểm của từng em
function LocHocSinhGioi() {
  // TODO: const gioi = DANH_SACH_MAU.filter(...) rồi .map(...)
  return (
    <ul>
      <li>Chưa cài đặt</li>
    </ul>
  );
}

// TODO 3: Viết component `BangVoiLocTrang` — giống BangDiemVidu nhưng có thêm
//   state `chiHienXong: boolean` (mặc định false) và 1 nút toggle "Lọc đã xong",
//   khi bật lọc chỉ render các hàng có xong === true
function BangVoiLocTrang() {
  const [chiHienXong, setChiHienXong] = useState(false);
  // TODO: filter danh sách theo chiHienXong trước khi .map()
  return (
    <div>
      <button
        className="btn outline"
        onClick={() => setChiHienXong(!chiHienXong)}
      >
        {chiHienXong ? "Hiện tất cả" : "Lọc đã xong"}
      </button>
      <p>Chưa cài đặt</p>
    </div>
  );
}

// ---- Kiểm tra ----
export function Bai05RenderDong() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);

  function chamDiem() {
    const r = [];
    const ul1 = document.querySelector("#t1 ul");
    r.push({
      mota: "DanhSachCongViec render <ul> với 3 items",
      ok: (ul1?.querySelectorAll("li").length ?? 0) === 3,
    });
    const ul2 = document.querySelector("#t2 ul");
    r.push({
      mota: "DanhSachCongViec rỗng hiện <p>Danh sách trống</p>",
      ok: !!document.querySelector("#t2 p")?.textContent?.includes("trống"),
    });
    const ul3 = document.querySelector("#t3 ul");
    r.push({
      mota: "LocHocSinhGioi chỉ hiện học sinh >= 8 điểm (An + Dũng)",
      ok: (ul3?.querySelectorAll("li").length ?? 0) === 2,
    });
    setResults(r);
  }

  return (
    <div>
      <h1>Bài 05: Render động</h1>
      <p className="ly-thuyet">
        Dùng <code>.map()</code> để render danh sách — mỗi item cần prop{" "}
        <code>key</code> duy nhất. Conditional rendering: dùng <code>&& </code>
        hoặc ternary <code>? :</code> để hiện/ẩn theo điều kiện.
      </p>
      <h2>Demo</h2>
      <div className="demo-section">
        <BangDiemVidu />
      </div>
      <h2>Bài tập</h2>
      <div className="demo-section">
        <p>
          <strong>TODO 1:</strong> DanhSachCongViec — render danh sách hoặc
          "Danh sách trống"
        </p>
        <DanhSachCongViec items={["Học bài", "Tập thể dục", "Đọc sách"]} />
        <p>
          <strong>TODO 2:</strong> LocHocSinhGioi — lọc và render chỉ học sinh
          giỏi
        </p>
        <LocHocSinhGioi />
        <p>
          <strong>TODO 3:</strong> BangVoiLocTrang — bảng có nút lọc
        </p>
        <BangVoiLocTrang />
      </div>
      <div style={{ display: "none" }}>
        <div id="t1">
          <DanhSachCongViec items={["a", "b", "c"]} />
        </div>
        <div id="t2">
          <DanhSachCongViec items={[]} />
        </div>
        <div id="t3">
          <LocHocSinhGioi />
        </div>
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

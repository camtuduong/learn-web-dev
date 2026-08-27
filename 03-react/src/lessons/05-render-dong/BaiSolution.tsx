// ĐÁP ÁN — Bài 05: Render động
import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

const DANH_SACH_MAU = [
  { id: 1, ten: "An", diem: 9, xong: true },
  { id: 2, ten: "Bình", diem: 6, xong: false },
  { id: 3, ten: "Chi", diem: 4, xong: false },
  { id: 4, ten: "Dũng", diem: 8, xong: true },
];

function DanhSachCongViec({ items }: { items: string[] }) {
  if (items.length === 0) return <p>Danh sách trống</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function LocHocSinhGioi() {
  const gioi = DANH_SACH_MAU.filter((hs) => hs.diem >= 8);
  return (
    <ul>
      {gioi.map((hs) => (
        <li key={hs.id}>
          {hs.ten} — {hs.diem} điểm
        </li>
      ))}
    </ul>
  );
}

function BangVoiLocTrang() {
  const [chiHienXong, setChiHienXong] = useState(false);
  const hienThi = chiHienXong
    ? DANH_SACH_MAU.filter((hs) => hs.xong)
    : DANH_SACH_MAU;
  return (
    <div>
      <button
        className="btn outline"
        onClick={() => setChiHienXong(!chiHienXong)}
      >
        {chiHienXong ? "Hiện tất cả" : "Lọc đã xong"}
      </button>
      <ul>
        {hienThi.map((hs) => (
          <li key={hs.id}>
            {hs.ten} {hs.xong ? "✅" : "⏳"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Bai05RenderDong() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);

  function chamDiem() {
    const r = [];
    const ul1 = document.querySelector("#t1s ul");
    r.push({
      mota: "DanhSachCongViec render <ul> với 3 items",
      ok: (ul1?.querySelectorAll("li").length ?? 0) === 3,
    });
    r.push({
      mota: "DanhSachCongViec rỗng hiện <p>Danh sách trống</p>",
      ok: !!document.querySelector("#t2s p")?.textContent?.includes("trống"),
    });
    const ul3 = document.querySelector("#t3s ul");
    r.push({
      mota: "LocHocSinhGioi chỉ hiện 2 học sinh >= 8 điểm",
      ok: (ul3?.querySelectorAll("li").length ?? 0) === 2,
    });
    setResults(r);
  }

  return (
    <div>
      <h1>Bài 05: Render động (ĐÁP ÁN)</h1>
      <div style={{ display: "none" }}>
        <div id="t1s">
          <DanhSachCongViec items={["a", "b", "c"]} />
        </div>
        <div id="t2s">
          <DanhSachCongViec items={[]} />
        </div>
        <div id="t3s">
          <LocHocSinhGioi />
        </div>
      </div>
      <div className="demo-section">
        <DanhSachCongViec items={["Học bài", "Tập thể dục"]} />
        <DanhSachCongViec items={[]} />
        <LocHocSinhGioi />
        <BangVoiLocTrang />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

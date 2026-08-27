// Bài 07: useEffect
import { useState, useEffect } from "react";
import { KiemTra } from "../../KiemTra.js";

// ---- Ví dụ: cập nhật title của tab khi counter thay đổi ----
function TitleCap() {
  const [dem, setDem] = useState(0);
  useEffect(() => {
    document.title = `(${dem}) Học React`;
    return () => {
      document.title = "Học React";
    }; // cleanup khi unmount
  }, [dem]); // dependency array: [dem] nghĩa là chỉ chạy lại khi `dem` thay đổi
  return (
    <div className="demo-section">
      <p>Số đếm: {dem} (nhìn tab trình duyệt để thấy title thay đổi)</p>
      <button className="btn" onClick={() => setDem(dem + 1)}>
        Tăng
      </button>
    </div>
  );
}

// ---- Bài tập ----

// TODO 1: Viết component `DongHo` — dùng useEffect và setInterval để cập nhật
//   state `thoiGian` (string, format HH:MM:SS) mỗi giây. Nhớ clearInterval khi cleanup!
function DongHo() {
  const [thoiGian, setThoiGian] = useState(
    new Date().toLocaleTimeString("vi-VN"),
  );
  useEffect(() => {
    // TODO: const interval = setInterval(() => setThoiGian(new Date().toLocaleTimeString("vi-VN")), 1000);
    //       return () => clearInterval(interval);
  }, []); // chạy 1 lần khi mount, cleanup khi unmount
  return (
    <div className="demo-section">
      <p>Đồng hồ: {thoiGian}</p>
    </div>
  );
}

// TODO 2: Viết component `FetchGiaDau` — dùng useEffect để fetch dữ liệu từ
//   URL: https://api.coindesk.com/v1/bpi/currentprice.json (API công khai, không cần key)
//   Lưu state `gia: string` và hiển thị giá USD của Bitcoin, hoặc "Đang tải..."
function FetchGiaDau() {
  const [gia, setGia] = useState("Đang tải...");
  useEffect(() => {
    // TODO: fetch("https://api.coindesk.com/v1/bpi/currentprice.json")
    //   .then(res => res.json())
    //   .then(data => setGia(data.bpi.USD.rate))
    //   .catch(() => setGia("Lỗi tải dữ liệu"));
  }, []); // dependency array rỗng = chỉ chạy 1 lần khi component mount
  return (
    <div className="demo-section">
      <p>Giá Bitcoin (USD): {gia}</p>
    </div>
  );
}

// TODO 3: Viết component `TheoDoiRongCuaSoWidth` — dùng useEffect để lắng nghe
//   sự kiện window "resize", cập nhật state `rong` mỗi khi cửa sổ thay đổi.
//   Nhớ removeEventListener khi cleanup!
function TheoDoiRongCuaSo() {
  const [rong, setRong] = useState(window.innerWidth);
  useEffect(() => {
    // TODO: const handler = () => setRong(window.innerWidth);
    //       window.addEventListener("resize", handler);
    //       return () => window.removeEventListener("resize", handler);
  }, []);
  return (
    <div className="demo-section">
      <p>Chiều rộng cửa sổ: {rong}px (thay đổi kích thước để thấy)</p>
    </div>
  );
}

// ---- Kiểm tra ----
export function Bai07UseEffect() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [];
    r.push({
      mota: "DongHo render được (không crash)",
      ok: !!document.querySelector("#t-donghop p"),
    });
    r.push({
      mota: "TheoDoiRongCuaSo render được",
      ok: !!document.querySelector("#t-rongcs p")?.textContent?.includes("px"),
    });
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 07: useEffect</h1>
      <p className="ly-thuyet">
        <code>
          {"useEffect(() => { /* hiệu ứng phụ */ return cleanup; }, [deps])"}
        </code>
        <br />
        Chạy SAU khi React vẽ xong. <code>deps = []</code>: chỉ chạy khi mount.
        Hàm cleanup chạy trước khi effect chạy lại hoặc khi component unmount.
      </p>
      <h2>Demo</h2>
      <TitleCap />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> DongHo — setInterval cập nhật thời gian mỗi
        giây
      </p>
      <DongHo />
      <p>
        <strong>TODO 2:</strong> FetchGiaDau — fetch API khi mount
      </p>
      <FetchGiaDau />
      <p>
        <strong>TODO 3:</strong> TheoDoiRongCuaSo — lắng nghe resize event
      </p>
      <TheoDoiRongCuaSo />
      <div style={{ display: "none" }}>
        <div id="t-donghop">
          <DongHo />
        </div>
        <div id="t-rongcs">
          <TheoDoiRongCuaSo />
        </div>
      </div>
      <button className="btn" style={{ marginTop: 8 }} onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

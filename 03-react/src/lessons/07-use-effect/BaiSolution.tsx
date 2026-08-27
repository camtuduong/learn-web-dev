// ĐÁP ÁN — Bài 07: useEffect
import { useState, useEffect } from "react";
import { KiemTra } from "../../KiemTra.js";

function DongHo() {
  const [thoiGian, setThoiGian] = useState(
    new Date().toLocaleTimeString("vi-VN"),
  );
  useEffect(() => {
    const interval = setInterval(
      () => setThoiGian(new Date().toLocaleTimeString("vi-VN")),
      1000,
    );
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="demo-section">
      <p>Đồng hồ: {thoiGian}</p>
    </div>
  );
}

function FetchGiaDau() {
  const [gia, setGia] = useState("Đang tải...");
  useEffect(() => {
    fetch("https://api.coindesk.com/v1/bpi/currentprice.json")
      .then((res) => res.json())
      .then((data) => setGia(data.bpi.USD.rate as string))
      .catch(() => setGia("Lỗi tải dữ liệu"));
  }, []);
  return (
    <div className="demo-section">
      <p>Giá Bitcoin (USD): {gia}</p>
    </div>
  );
}

function TheoDoiRongCuaSo() {
  const [rong, setRong] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setRong(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return (
    <div className="demo-section">
      <p>Chiều rộng cửa sổ: {rong}px</p>
    </div>
  );
}

export function Bai07UseEffect() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [];
    r.push({
      mota: "DongHo render được",
      ok: !!document.querySelector("#td-s p"),
    });
    r.push({
      mota: "TheoDoiRongCuaSo hiển thị px",
      ok: !!document.querySelector("#tr-s p")?.textContent?.includes("px"),
    });
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 07: useEffect (ĐÁP ÁN)</h1>
      <div style={{ display: "none" }}>
        <div id="td-s">
          <DongHo />
        </div>
        <div id="tr-s">
          <TheoDoiRongCuaSo />
        </div>
      </div>
      <div className="demo-section">
        <DongHo />
        <FetchGiaDau />
        <TheoDoiRongCuaSo />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

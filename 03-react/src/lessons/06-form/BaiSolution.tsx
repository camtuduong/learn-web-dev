// ĐÁP ÁN — Bài 06: Form
import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

function FormTinhTong() {
  const [soA, setSoA] = useState("");
  const [soB, setSoB] = useState("");
  const [tong, setTong] = useState<number | null>(null);
  return (
    <form
      className="demo-section"
      onSubmit={(e) => {
        e.preventDefault();
        setTong(Number(soA) + Number(soB));
      }}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        maxWidth: 240,
      }}
    >
      <input
        type="number"
        placeholder="Số A"
        value={soA}
        onChange={(e) => setSoA(e.target.value)}
      />
      <input
        type="number"
        placeholder="Số B"
        value={soB}
        onChange={(e) => setSoB(e.target.value)}
      />
      <button className="btn" type="submit">
        Tính
      </button>
      {tong !== null && <p>Kết quả: {tong}</p>}
    </form>
  );
}

function FormThem() {
  const [noiDung, setNoiDung] = useState("");
  const [danhSach, setDanhSach] = useState<string[]>([]);
  function xuLyThem(e: React.FormEvent) {
    e.preventDefault();
    if (!noiDung.trim()) return;
    setDanhSach([...danhSach, noiDung.trim()]);
    setNoiDung("");
  }
  return (
    <form className="demo-section" onSubmit={xuLyThem}>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          placeholder="Tên công việc..."
          value={noiDung}
          onChange={(e) => setNoiDung(e.target.value)}
        />
        <button className="btn" type="submit">
          Thêm
        </button>
      </div>
      <ul>
        {danhSach.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </form>
  );
}

export function Bai06Form() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r: { mota: string; ok: boolean; chiTiet?: string }[] = [];
    const formTong = document.querySelector<HTMLFormElement>("#t-tongg-s form");
    const inputs = formTong?.querySelectorAll("input");
    const setter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    )?.set;
    if (inputs && inputs[0] && inputs[1]) {
      setter?.call(inputs[0], "3");
      inputs[0].dispatchEvent(new Event("input", { bubbles: true }));
      setter?.call(inputs[1], "7");
      inputs[1].dispatchEvent(new Event("input", { bubbles: true }));
      formTong?.dispatchEvent(new Event("submit", { bubbles: true }));
    }
    setTimeout(() => {
      const p = document.querySelector("#t-tongg-s p");
      r.push({
        mota: "FormTinhTong hiển thị kết quả 10",
        ok: !!p?.textContent?.includes("10"),
        chiTiet: p?.textContent ?? undefined,
      });
      const formThem =
        document.querySelector<HTMLFormElement>("#t-them-s form");
      const inputThem = formThem?.querySelector<HTMLInputElement>("input");
      setter?.call(inputThem, "Học React");
      inputThem?.dispatchEvent(new Event("input", { bubbles: true }));
      formThem?.dispatchEvent(new Event("submit", { bubbles: true }));
      setTimeout(() => {
        r.push({
          mota: "FormThem thêm item vào danh sách",
          ok: (formThem?.querySelectorAll("li").length ?? 0) >= 1,
        });
        setResults([...r]);
      }, 50);
    }, 50);
  }
  return (
    <div>
      <h1>Bài 06: Form (ĐÁP ÁN)</h1>
      <div style={{ display: "none" }}>
        <div id="t-tongg-s">
          <FormTinhTong />
        </div>
        <div id="t-them-s">
          <FormThem />
        </div>
      </div>
      <div className="demo-section">
        <FormTinhTong />
        <FormThem />
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

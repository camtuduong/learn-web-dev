// Bài 06: Form (Controlled Components)
import { useState } from "react";
import { KiemTra } from "../../KiemTra.js";

// ---- Ví dụ: Form đăng nhập đơn giản ----
function FormDangNhapVidu() {
  const [email, setEmail] = useState("");
  const [matKhau, setMatKhau] = useState("");
  const [thongBao, setThongBao] = useState("");

  function xuLySubmit(e: React.FormEvent) {
    e.preventDefault(); // ngăn trang reload (hành vi mặc định của form HTML)
    if (!email || !matKhau) {
      setThongBao("Vui lòng nhập đầy đủ!");
      return;
    }
    setThongBao(`Đã nhận: ${email}`);
  }

  return (
    <form
      className="demo-section"
      onSubmit={xuLySubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        maxWidth: 320,
      }}
    >
      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="Mật khẩu"
        value={matKhau}
        onChange={(e) => setMatKhau(e.target.value)}
      />
      <button className="btn" type="submit">
        Đăng nhập
      </button>
      {thongBao && (
        <p
          style={{ color: thongBao.startsWith("Đã") ? "seagreen" : "crimson" }}
        >
          {thongBao}
        </p>
      )}
    </form>
  );
}

// ---- Bài tập ----

// TODO 1: Viết component `FormTinhTong` — 2 input số (soA và soB),
//   1 button "Tính", và 1 <p> hiển thị tổng khi bấm submit
//   (dùng onSubmit của form với e.preventDefault())
function FormTinhTong() {
  const [soA, setSoA] = useState("");
  const [soB, setSoB] = useState("");
  const [tong, setTong] = useState<number | null>(null);
  // TODO: return form JSX với 2 input, button submit, và hiển thị kết quả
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
      {/* TODO: hiển thị kết quả tong ở đây */}
    </form>
  );
}

// TODO 2: Viết component `FormThem` — 1 input text cho tên công việc + nút "Thêm",
//   mỗi lần submit thì thêm vào mảng state và xoá input.
//   Render danh sách các công việc đã thêm bên dưới form.
function FormThem() {
  const [noiDung, setNoiDung] = useState("");
  const [danhSach, setDanhSach] = useState<string[]>([]);

  function xuLyThem(e: React.FormEvent) {
    e.preventDefault();
    // TODO: nếu noiDung trống thì return; push noiDung vào danhSach; xoá noiDung
    // Gợi ý: setDanhSach([...danhSach, noiDung]);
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
      {/* TODO: render danh sách <ul> với danhSach.map(...) */}
    </form>
  );
}

// ---- Kiểm tra ----
export function Bai06Form() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);

  function chamDiem() {
    const r: { mota: string; ok: boolean; chiTiet?: string }[] = [];

    // Test FormTinhTong
    const formTong = document.querySelector<HTMLFormElement>("#t-tongg form");
    const inputs = formTong?.querySelectorAll("input");
    if (inputs && inputs[0] && inputs[1]) {
      const setterA = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
      )?.set;
      setterA?.call(inputs[0], "3");
      inputs[0].dispatchEvent(new Event("input", { bubbles: true }));
      setterA?.call(inputs[1], "7");
      inputs[1].dispatchEvent(new Event("input", { bubbles: true }));
      formTong?.dispatchEvent(new Event("submit", { bubbles: true }));
    }
    setTimeout(() => {
      const p = document.querySelector("#t-tongg p");
      r.push({
        mota: "FormTinhTong hiển thị kết quả 10",
        ok: !!p?.textContent?.includes("10"),
        chiTiet: p?.textContent ?? undefined,
      });

      // Test FormThem
      const formThem = document.querySelector<HTMLFormElement>("#t-them form");
      const inputThem = formThem?.querySelector<HTMLInputElement>("input");
      const setterThem = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
      )?.set;
      setterThem?.call(inputThem, "Học React");
      inputThem?.dispatchEvent(new Event("input", { bubbles: true }));
      formThem?.dispatchEvent(new Event("submit", { bubbles: true }));
      setTimeout(() => {
        const li = formThem?.querySelectorAll("li");
        r.push({
          mota: "FormThem thêm 1 item vào danh sách sau submit",
          ok: (li?.length ?? 0) >= 1,
          chiTiet: `${li?.length ?? 0} li`,
        });
        setResults([...r]);
      }, 50);
    }, 50);
  }

  return (
    <div>
      <h1>Bài 06: Form</h1>
      <p className="ly-thuyet">
        "Controlled component": input được kiểm soát bởi React state.{" "}
        <code>value={"{state}"}</code> + <code>onChange</code> = 2 chiều đồng
        bộ. Form HTML dùng <code>onSubmit</code> với{" "}
        <code>e.preventDefault()</code>
        để ngăn trang reload.
      </p>
      <h2>Demo</h2>
      <FormDangNhapVidu />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> FormTinhTong — hiển thị tổng sau submit
      </p>
      <FormTinhTong />
      <p>
        <strong>TODO 2:</strong> FormThem — thêm công việc vào danh sách
      </p>
      <FormThem />
      <div style={{ display: "none" }}>
        <div id="t-tongg">
          <FormTinhTong />
        </div>
        <div id="t-them">
          <FormThem />
        </div>
      </div>
      <button className="btn" style={{ marginTop: 8 }} onClick={chamDiem}>
        Chấm điểm
      </button>
      <KiemTra results={results} />
    </div>
  );
}

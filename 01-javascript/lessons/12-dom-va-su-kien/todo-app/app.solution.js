// ĐÁP ÁN — Dự án Todo List bằng JavaScript thuần
// Xem file app.js để đọc phần lý thuyết + đề bài chi tiết.

let danhSachViec = [
  { id: 1, noiDung: "Học xong bài DOM và sự kiện", xong: true },
  { id: 2, noiDung: "Làm dự án Todo List", xong: false },
];
let idTiepTheo = 3;

const oNhapViec = document.getElementById("o-nhap-viec");
const nutThemViec = document.getElementById("nut-them-viec");
const danhSachEl = document.getElementById("danh-sach-viec");
const soViecConLaiEl = document.getElementById("so-viec-con-lai");

function veLaiGiaoDien() {
  danhSachEl.innerHTML = "";

  for (const viec of danhSachViec) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = viec.xong;
    checkbox.addEventListener("change", () => toggleXong(viec.id));

    const span = document.createElement("span");
    span.textContent = viec.noiDung;
    if (viec.xong) span.classList.add("da-xong");

    const nutXoa = document.createElement("button");
    nutXoa.textContent = "Xoá";
    nutXoa.addEventListener("click", () => xoaViec(viec.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(nutXoa);
    danhSachEl.appendChild(li);
  }

  soViecConLaiEl.textContent = danhSachViec.filter((v) => !v.xong).length;
}

function themViec(noiDung) {
  const noiDungSach = noiDung.trim();
  if (!noiDungSach) return;
  danhSachViec.push({ id: idTiepTheo, noiDung: noiDungSach, xong: false });
  idTiepTheo++;
  veLaiGiaoDien();
}

function toggleXong(id) {
  danhSachViec = danhSachViec.map((v) =>
    v.id === id ? { ...v, xong: !v.xong } : v,
  );
  veLaiGiaoDien();
}

function xoaViec(id) {
  danhSachViec = danhSachViec.filter((v) => v.id !== id);
  veLaiGiaoDien();
}

nutThemViec.addEventListener("click", () => {
  themViec(oNhapViec.value);
  oNhapViec.value = "";
  oNhapViec.focus();
});

oNhapViec.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    themViec(oNhapViec.value);
    oNhapViec.value = "";
  }
});

veLaiGiaoDien();

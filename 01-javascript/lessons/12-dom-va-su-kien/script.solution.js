// ĐÁP ÁN — Bài 12: DOM và sự kiện (DOM & Events)
// Xem file script.js để đọc phần lý thuyết + đề bài chi tiết.

import { checkDom, summaryDom } from "../../helpers/checkDom.js";

const tieuDe = document.getElementById("tieu-de");
const nutDoiMau = document.getElementById("nut-doi-mau");
const nutDem = document.getElementById("nut-dem");
const soLanBam = document.getElementById("so-lan-bam");

nutDoiMau.addEventListener("click", () => {
  tieuDe.classList.toggle("mau-xanh");
});

let dem = 0;
nutDem.addEventListener("click", () => {
  dem++;
  soLanBam.textContent = dem;
});

const oNhapTen = document.getElementById("o-nhap-ten");
const nutChao = document.getElementById("nut-chao");
const loiChao = document.getElementById("loi-chao");
nutChao.addEventListener("click", () => {
  loiChao.textContent = `Xin chào, ${oNhapTen.value}!`;
});

const danhSachViec = document.getElementById("danh-sach-viec");
const nutThemViec = document.getElementById("nut-them-viec");
let soViec = 0;
nutThemViec.addEventListener("click", () => {
  soViec++;
  const li = document.createElement("li");
  li.textContent = `Việc cần làm #${soViec}`;
  danhSachViec.appendChild(li);
});

const nutChamDiem = document.getElementById("nut-cham-diem");
const ketQuaKiemTra = document.getElementById("ket-qua-kiem-tra");

nutChamDiem.addEventListener("click", () => {
  ketQuaKiemTra.innerHTML = "";

  nutDem.click();
  nutDem.click();
  nutDem.click();
  checkDom(
    ketQuaKiemTra,
    "Đếm đúng 3 lần bấm nutDem",
    soLanBam.textContent,
    "3",
  );

  oNhapTen.value = "An";
  nutChao.click();
  checkDom(
    ketQuaKiemTra,
    "Lời chào hiển thị đúng",
    loiChao.textContent,
    "Xin chào, An!",
  );

  nutThemViec.click();
  nutThemViec.click();
  checkDom(
    ketQuaKiemTra,
    "Danh sách việc có đúng 2 mục sau 2 lần bấm",
    String(danhSachViec.children.length),
    "2",
  );

  summaryDom(ketQuaKiemTra);
});

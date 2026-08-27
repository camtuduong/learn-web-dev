// ============================================================
// Bài 12: DOM và sự kiện (DOM & Events)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Cho đến giờ, code JS của bạn chỉ in ra console. Nhưng mục
//   đích ban đầu và chính của JS (1995) là làm cho TRANG WEB "sống
//   động": đổi nội dung, phản ứng khi người dùng bấm nút, gõ phím...
//   Trình duyệt biểu diễn 1 trang HTML dưới dạng cây đối tượng gọi
//   là DOM (Document Object Model) — JS có thể đọc/sửa cây này.
//   Đây là bài NỀN TẢNG trước khi học React, vì React về bản chất
//   cũng chỉ là một cách "thông minh hơn" để sinh ra và cập nhật
//   DOM — hiểu DOM thao tác tay giúp bạn hiểu React đang giúp bạn
//   tránh những việc gì.
// ============================================================

import { checkDom, summaryDom } from "../../helpers/checkDom.js";

// ------------------------------------------------------------
// 1. Chọn phần tử DOM (element selection) - đã viết sẵn
// ------------------------------------------------------------
// document.getElementById(id) và document.querySelector(cssSelector) là 2 cách
// phổ biến nhất để "lấy" 1 phần tử HTML ra biến JS để thao tác.
const tieuDe = document.getElementById("tieu-de");
const nutDoiMau = document.getElementById("nut-doi-mau");
const nutDem = document.getElementById("nut-dem");
const soLanBam = document.getElementById("so-lan-bam");

// ------------------------------------------------------------
// 2. Ví dụ: addEventListener + classList (đã viết sẵn, không cần sửa)
// ------------------------------------------------------------
// addEventListener("click", ham) đăng ký "khi phần tử này được click, chạy hàm này"
// classList.toggle("ten-class") thêm class nếu chưa có, xoá nếu đã có
nutDoiMau.addEventListener("click", () => {
  tieuDe.classList.toggle("mau-xanh");
});

// ------------------------------------------------------------
// 3. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Mỗi lần bấm `nutDem`, tăng biến `dem` lên 1 và cập nhật
//   `soLanBam.textContent` bằng giá trị mới của `dem`.
let dem = 0;
nutDem.addEventListener("click", () => {
  // TODO: dem++; roi cap nhat soLanBam.textContent
});

// TODO 2: Khi bấm `nutChao`, đọc giá trị người dùng gõ vào `oNhapTen.value`,
//   rồi hiển thị "Xin chào, <tên>!" vào `loiChao.textContent`
const oNhapTen = document.getElementById("o-nhap-ten");
const nutChao = document.getElementById("nut-chao");
const loiChao = document.getElementById("loi-chao");
nutChao.addEventListener("click", () => {
  // TODO: viết code ở đây
});

// TODO 3: Khi bấm `nutThemViec`, tạo 1 phần tử <li> mới với nội dung
//   "Việc cần làm #<số thứ tự>" (số thứ tự tăng dần bắt đầu từ 1) và
//   thêm vào cuối `danhSachViec` bằng appendChild
//   Gợi ý: document.createElement("li"), rồi li.textContent = "...",
//   rồi danhSachViec.appendChild(li)
const danhSachViec = document.getElementById("danh-sach-viec");
const nutThemViec = document.getElementById("nut-them-viec");
let soViec = 0;
nutThemViec.addEventListener("click", () => {
  // TODO: viết code ở đây
});

// ------------------------------------------------------------
// 4. Chấm điểm tự động (đã viết sẵn) — mô phỏng thao tác người dùng rồi kiểm tra
// ------------------------------------------------------------
const nutChamDiem = document.getElementById("nut-cham-diem");
const ketQuaKiemTra = document.getElementById("ket-qua-kiem-tra");

nutChamDiem.addEventListener("click", () => {
  ketQuaKiemTra.innerHTML = ""; // xoá kết quả của lần chấm trước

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

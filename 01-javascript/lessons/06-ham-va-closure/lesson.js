// ============================================================
// Bài 06: Hàm và Closure (Functions & Closures)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Hàm (function) giúp ta đóng gói một đoạn logic để dùng lại
//   nhiều lần thay vì copy-paste code. Đặc biệt, JS coi hàm là
//   "công dân hạng nhất" (first-class citizen): hàm có thể được
//   gán cho biến, truyền làm tham số, hay trả về từ hàm khác —
//   điều này mở đường cho khái niệm CLOSURE, một trong những ý
//   tưởng nền tảng nhất của JS. Closure sẽ xuất hiện lại NGUYÊN
//   VẸN khi bạn học Hook `useState` của React sau này, nên hãy
//   hiểu thật kỹ bài này!
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) 3 cách khai báo hàm phổ biến nhất:

// Cách 1: function declaration (được "hoisting" - gọi được cả trước khi khai báo)
function cong(a, b) {
  return a + b;
}

// Cách 2: function expression (gán hàm vào biến, KHÔNG hoisting)
const tru = function (a, b) {
  return a - b;
};

// Cách 3: arrow function (ES6, cú pháp ngắn gọn, thường dùng nhất trong code hiện đại)
const nhan = (a, b) => a * b; // nếu chỉ có 1 dòng return, có thể bỏ {} và `return`
const chia = (a, b) => {
  if (b === 0) return null;
  return a / b;
};

console.log(cong(2, 3), tru(5, 2), nhan(4, 3), chia(10, 2));

// (b) Tham số mặc định (default parameter) và tham số rest (...gom nhiều đối số)
function chaoHoi(ten = "bạn") {
  return `Xin chào, ${ten}!`;
}
console.log(chaoHoi()); // "Xin chào, bạn!" (dùng giá trị mặc định)
console.log(chaoHoi("Lan")); // "Xin chào, Lan!"

function tongNhieuSo(...cacSo) {
  // cacSo là 1 MẢNG chứa tất cả đối số truyền vào, dù bao nhiêu cái
  return cacSo.reduce((tong, so) => tong + so, 0);
}
console.log(tongNhieuSo(1, 2, 3, 4)); // 10

// (c) CLOSURE: một hàm "nhớ" được môi trường (scope) nơi nó được tạo ra,
// kể cả sau khi hàm cha đã chạy xong.
function taoBoDem() {
  let dem = 0; // biến này bị "khoá" bên trong closure, không ai bên ngoài đụng vào được
  return function () {
    dem++; // hàm con vẫn "nhớ" và sửa được `dem` dù taoBoDem() đã return từ lâu
    return dem;
  };
}
const demSo = taoBoDem();
console.log(demSo()); // 1
console.log(demSo()); // 2
console.log(demSo()); // 3 - mỗi lần gọi, `dem` vẫn được giữ nguyên giữa các lần gọi!
// => Đây chính xác là cách React Hook `useState` "nhớ" giá trị giữa các lần re-render.

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết arrow function `binhPhuong(n)` trả về n * n
const binhPhuong = (n) => 0; // <-- sửa lại

// TODO 2: Viết hàm `gioiThieu(ten, tuoi = 18)` trả về chuỗi
//   "Tôi tên <ten>, <tuoi> tuổi." — `tuoi` có giá trị mặc định là 18
function gioiThieu(ten, tuoi) {
  // TODO: thêm giá trị mặc định cho tuoi, và return chuỗi đúng định dạng
}

// TODO 3: Viết hàm `soLonNhat(...cacSo)` dùng rest parameter, trả về số lớn nhất
//   trong danh sách. Gợi ý: dùng Math.max(...cacSo)
function soLonNhat(...cacSo) {
  // TODO: viết code ở đây
}

// TODO 4: Viết hàm `taoNguoiChao(loiChao)` trả về MỘT HÀM KHÁC nhận `ten`,
//   và trả về `${loiChao}, ${ten}!` — đây chính là một closure!
//   Ví dụ: const chaoTiengViet = taoNguoiChao("Xin chào");
//          chaoTiengViet("Lan") === "Xin chào, Lan!"
function taoNguoiChao(loiChao) {
  // TODO: return một arrow function (ten) => `${loiChao}, ${ten}!`
  return (ten) => undefined; // <-- xoá dòng này, viết code thật của bạn thay vào
}

// TODO 5: Viết hàm `taoNganHang(soDuBanDau)` mô phỏng tài khoản ngân hàng bằng
//   closure. Nó phải trả về 1 OBJECT có 2 hàm:
//   - napTien(soTien): cộng thêm tiền, trả về số dư mới
//   - kiemTraSoDu(): trả về số dư hiện tại
//   Số dư được lưu ở biến riêng bên trong (không ai truy cập trực tiếp được).
function taoNganHang(soDuBanDau) {
  let soDu = soDuBanDau;
  return {
    napTien(soTien) {
      // TODO: cộng soTien vào soDu, rồi return soDu
    },
    kiemTraSoDu() {
      // TODO: return soDu
    },
  };
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 06: HÀM VÀ CLOSURE\n");

  check("binhPhuong(5) = 25", binhPhuong(5), 25);
  check("binhPhuong(-3) = 9", binhPhuong(-3), 9);

  check("gioiThieu('An', 20)", gioiThieu("An", 20), "Tôi tên An, 20 tuổi.");
  check(
    "gioiThieu('Bình') dùng tuổi mặc định 18",
    gioiThieu("Bình"),
    "Tôi tên Bình, 18 tuổi.",
  );

  check("soLonNhat(3, 7, 2, 9, 4) = 9", soLonNhat(3, 7, 2, 9, 4), 9);

  const chaoTiengViet = taoNguoiChao("Xin chào");
  check(
    "taoNguoiChao closure hoạt động",
    chaoTiengViet("Lan"),
    "Xin chào, Lan!",
  );

  const taiKhoan = taoNganHang(100);
  check("taoNganHang: nạp 50 -> số dư 150", taiKhoan.napTien(50), 150);
  check("taoNganHang: kiểm tra số dư sau khi nạp", taiKhoan.kiemTraSoDu(), 150);

  summary();
}

chayKiemTra();

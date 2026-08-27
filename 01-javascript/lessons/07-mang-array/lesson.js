// ============================================================
// Bài 07: Mảng (Array)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Hầu hết dữ liệu thực tế đều là DANH SÁCH: danh sách tin nhắn,
//   danh sách bạn bè, danh sách sản phẩm... Mảng (Array) là cách
//   JS lưu trữ danh sách. Quan trọng hơn: các phương thức như
//   `map`, `filter`, `reduce` mà bạn học ở đây sẽ được dùng LẠI
//   NGUYÊN VẸN khi bạn học React để hiển thị danh sách ra giao
//   diện (vd: render danh sách tin nhắn trong app chat). Đầu tư
//   thời gian học kỹ bài này sẽ giúp học React nhàn hơn rất nhiều!
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

const soDem = [10, 20, 30, 40, 50];

// (a) Truy cập / thêm / xoá phần tử (các hàm này THAY ĐỔI mảng gốc - "mutating")
console.log(soDem[0]); // 10 (chỉ số bắt đầu từ 0)
console.log(soDem.length); // 5
const banSao = [...soDem]; // dùng spread để copy mảng, tránh sửa nhầm mảng gốc
banSao.push(60); // thêm vào cuối
banSao.pop(); // xoá phần tử cuối
banSao.unshift(0); // thêm vào đầu
banSao.shift(); // xoá phần tử đầu

// (b) map: BIẾN ĐỔI từng phần tử, trả về MẢNG MỚI cùng độ dài (không sửa mảng gốc)
const gapDoi = soDem.map((so) => so * 2);
console.log(gapDoi); // [20, 40, 60, 80, 100]

// (c) filter: LỌC các phần tử thoả điều kiện, trả về MẢNG MỚI (có thể ngắn hơn)
const soLon30 = soDem.filter((so) => so > 30);
console.log(soLon30); // [40, 50]

// (d) reduce: GOM tất cả phần tử thành 1 GIÁ TRỊ DUY NHẤT (tổng, chuỗi, object...)
const tongTatCa = soDem.reduce((tong, so) => tong + so, 0); // 0 là giá trị khởi đầu
console.log(tongTatCa); // 150

// (e) find / some / every / includes
console.log(soDem.find((so) => so > 25)); // 30 (phần tử ĐẦU TIÊN thoả điều kiện)
console.log(soDem.some((so) => so > 100)); // false (có ÍT NHẤT 1 phần tử thoả không?)
console.log(soDem.every((so) => so > 0)); // true (TẤT CẢ phần tử có thoả không?)
console.log(soDem.includes(30)); // true

// (f) sort - LƯU Ý: sort() THAY ĐỔI mảng gốc và mặc định so sánh theo chuỗi (!),
// nên với số LUÔN cần truyền hàm so sánh (a, b) => a - b
const soLonXao = [40, 5, 100, 25];
const daSapXep = [...soLonXao].sort((a, b) => a - b); // dùng [...] để không sửa mảng gốc
console.log(daSapXep); // [5, 25, 40, 100]

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết hàm `nhanDoiMang(arr)` dùng .map() trả về mảng với mỗi phần tử x2
function nhanDoiMang(arr) {
  // TODO: return arr.map(...)
}

// TODO 2: Viết hàm `locSoChan(arr)` dùng .filter() trả về mảng chỉ chứa số chẵn
function locSoChan(arr) {
  // TODO: return arr.filter(...)
}

// TODO 3: Viết hàm `tongMang(arr)` dùng .reduce() trả về tổng tất cả phần tử
function tongMang(arr) {
  // TODO: return arr.reduce(...)
}

// TODO 4: Cho danh sách người dùng, viết hàm `timTheoTen(dsNguoiDung, ten)`
//   dùng .find() trả về OBJECT người dùng có tên trùng khớp, hoặc undefined
function timTheoTen(dsNguoiDung, ten) {
  // TODO: return dsNguoiDung.find(...)
}

// TODO 5: Viết hàm `coSoAmKhong(arr)` dùng .some() trả về true nếu mảng có
//   ÍT NHẤT 1 số âm
function coSoAmKhong(arr) {
  // TODO: return arr.some(...)
}

// TODO 6: Viết hàm `tatCaDeuDuong(arr)` dùng .every() trả về true nếu TẤT CẢ
//   phần tử đều là số dương (> 0)
function tatCaDeuDuong(arr) {
  // TODO: return arr.every(...)
}

// TODO 7: Viết hàm `sapXepTangDan(arr)` trả về MẢNG MỚI đã sắp xếp tăng dần,
//   KHÔNG được sửa mảng gốc (dùng spread [...arr] trước khi .sort())
function sapXepTangDan(arr) {
  // TODO: viết code ở đây
}

// TODO 8: Viết hàm `layTenTatCa(dsNguoiDung)` dùng .map() để trả về MẢNG chỉ
//   chứa các tên (string) từ mảng object người dùng.
//   Ví dụ: [{ten: "An"}, {ten: "Bình"}] => ["An", "Bình"]
//   (Đây chính xác là cách bạn sẽ hiển thị danh sách tên trong React sau này!)
function layTenTatCa(dsNguoiDung) {
  // TODO: viết code ở đây
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 07: MẢNG (ARRAY)\n");

  check("nhanDoiMang([1,2,3]) = [2,4,6]", nhanDoiMang([1, 2, 3]), [2, 4, 6]);
  check(
    "locSoChan([1,2,3,4,5,6]) = [2,4,6]",
    locSoChan([1, 2, 3, 4, 5, 6]),
    [2, 4, 6],
  );
  check("tongMang([1,2,3,4]) = 10", tongMang([1, 2, 3, 4]), 10);

  const dsNguoiDung = [
    { ten: "An", tuoi: 20 },
    { ten: "Bình", tuoi: 22 },
  ];
  check("timTheoTen tìm thấy 'Bình'", timTheoTen(dsNguoiDung, "Bình"), {
    ten: "Bình",
    tuoi: 22,
  });
  check(
    "timTheoTen không tìm thấy trả undefined",
    timTheoTen(dsNguoiDung, "Cường"),
    undefined,
  );

  check("coSoAmKhong([1,2,-3]) = true", coSoAmKhong([1, 2, -3]), true);
  check("coSoAmKhong([1,2,3]) = false", coSoAmKhong([1, 2, 3]), false);

  check("tatCaDeuDuong([1,2,3]) = true", tatCaDeuDuong([1, 2, 3]), true);
  check("tatCaDeuDuong([1,-2,3]) = false", tatCaDeuDuong([1, -2, 3]), false);

  check(
    "sapXepTangDan([40,5,100,25])",
    sapXepTangDan([40, 5, 100, 25]),
    [5, 25, 40, 100],
  );

  check(
    "layTenTatCa trả về mảng tên",
    layTenTatCa([{ ten: "An" }, { ten: "Bình" }]),
    ["An", "Bình"],
  );

  summary();
}

chayKiemTra();

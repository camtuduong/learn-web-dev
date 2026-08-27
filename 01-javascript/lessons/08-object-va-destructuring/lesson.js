// ============================================================
// Bài 08: Object và Destructuring
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Nếu Array là danh sách, thì Object là cách JS mô tả một "thực
//   thể" có nhiều thuộc tính (vd: 1 người dùng có tên, tuổi, email).
//   Destructuring (rút trích) là cú pháp ES6 giúp "bóc tách" nhanh
//   các thuộc tính ra biến riêng — cú pháp này xuất hiện ở KHẮP MỌI
//   NƠI trong React (props của component gần như luôn được viết
//   dưới dạng destructuring), nên đây là bài cực kỳ quan trọng.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) Tạo object, truy cập bằng dấu chấm hoặc dấu ngoặc vuông
const nguoiDung = {
  ten: "An",
  tuoi: 20,
  diaChi: { thanhPho: "Hà Nội" },
  chao() {
    // "method shorthand" - viết hàm ngay trong object, không cần `chao: function()`
    return `Xin chào, tôi là ${this.ten}`;
  },
};
console.log(nguoiDung.ten); // "An" (dot notation - phổ biến nhất)
console.log(nguoiDung["tuoi"]); // 20 (bracket notation - dùng khi tên thuộc tính là biến)
console.log(nguoiDung.chao());

// (b) Spread operator {...obj} - copy các thuộc tính sang object mới.
// Rất quan trọng vì giúp "cập nhật mà KHÔNG sửa object gốc" (immutability),
// nguyên tắc cốt lõi khi quản lý state trong React sau này.
const nguoiDungMoi = { ...nguoiDung, tuoi: 21 }; // giữ nguyên các thuộc tính khác, chỉ đổi tuoi
console.log(nguoiDungMoi.tuoi); // 21
console.log(nguoiDung.tuoi); // 20 - object gốc KHÔNG bị thay đổi!

// (c) Destructuring - "bóc" thuộc tính object ra biến riêng
const { ten, tuoi } = nguoiDung;
console.log(ten, tuoi); // "An" 20

const { ten: tenNguoiDung, ngheNghiep = "Chưa cập nhật" } = nguoiDung;
// -> đổi tên biến khi bóc (`ten` thành `tenNguoiDung`) và đặt giá trị mặc định
// nếu thuộc tính không tồn tại (`ngheNghiep` không có trong object -> dùng mặc định)
console.log(tenNguoiDung, ngheNghiep); // "An" "Chưa cập nhật"

// (d) Destructuring lồng nhau (nested) - lấy thẳng thuộc tính bên trong thuộc tính
const {
  diaChi: { thanhPho },
} = nguoiDung;
console.log(thanhPho); // "Hà Nội"

// (e) Optional chaining `?.` và nullish coalescing `??`
// - `?.`: nếu phần trước là null/undefined thì dừng lại, trả về undefined (không crash)
// - `??`: nếu bên trái là null/undefined thì lấy giá trị bên phải (khác `||` ở chỗ
//   `??` không tính 0 hay "" là "rỗng", chỉ tính null/undefined)
const nguoiDungKhongDiaChi = { ten: "Bình" };
console.log(nguoiDungKhongDiaChi.diaChi?.thanhPho); // undefined (không bị lỗi crash)
console.log(nguoiDungKhongDiaChi.diaChi?.thanhPho ?? "Chưa có"); // "Chưa có"

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết hàm `taoNguoiDung(ten, tuoi)` trả về object { ten, tuoi }
//   (dùng "property shorthand": nếu tên biến trùng tên thuộc tính, chỉ cần viết { ten, tuoi })
function taoNguoiDung(ten, tuoi) {
  // TODO: return { ten, tuoi }
}

// TODO 2: Viết hàm `layTenVaTuoi(nguoiDung)` dùng DESTRUCTURING trong tham số hàm
//   luôn (không cần dùng nguoiDung.ten), trả về chuỗi "<ten> - <tuoi> tuổi"
function layTenVaTuoi({ ten, tuoi }) {
  // TODO: return `${ten} - ${tuoi} tuổi`
}

// TODO 3: Viết hàm `capNhatTuoi(nguoiDung, tuoiMoi)` trả về OBJECT MỚI với tuổi
//   được cập nhật, KHÔNG được sửa object `nguoiDung` gốc (dùng spread {...})
function capNhatTuoi(nguoiDung, tuoiMoi) {
  // TODO: return { ...nguoiDung, tuoi: tuoiMoi }
}

// TODO 4: Viết hàm `layThanhPho(nguoiDung)` dùng optional chaining `?.` và
//   nullish coalescing `??` để lấy nguoiDung.diaChi.thanhPho, nếu không có thì
//   trả về "Chưa cập nhật"
function layThanhPho(nguoiDung) {
  // TODO: return nguoiDung?.diaChi?.thanhPho ?? "Chưa cập nhật"
}

// TODO 5: Viết hàm `demSoThuocTinh(obj)` dùng Object.keys() trả về SỐ LƯỢNG
//   thuộc tính (key) mà object đó có
function demSoThuocTinh(obj) {
  // TODO: return Object.keys(obj).length
}

// TODO 6: Viết hàm `layDanhSachGiaTri(obj)` dùng Object.values() trả về MẢNG
//   chứa tất cả giá trị của object
function layDanhSachGiaTri(obj) {
  // TODO: viết code ở đây
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 08: OBJECT VÀ DESTRUCTURING\n");

  check("taoNguoiDung('An', 20)", taoNguoiDung("An", 20), {
    ten: "An",
    tuoi: 20,
  });

  check(
    "layTenVaTuoi({ten:'Chi',tuoi:19})",
    layTenVaTuoi({ ten: "Chi", tuoi: 19 }),
    "Chi - 19 tuổi",
  );

  const goc = { ten: "An", tuoi: 20 };
  const capNhat = capNhatTuoi(goc, 25);
  check("capNhatTuoi trả về object mới với tuổi 25", capNhat, {
    ten: "An",
    tuoi: 25,
  });
  check("capNhatTuoi KHÔNG sửa object gốc", goc, { ten: "An", tuoi: 20 });

  check(
    "layThanhPho có địa chỉ",
    layThanhPho({ ten: "An", diaChi: { thanhPho: "Đà Nẵng" } }),
    "Đà Nẵng",
  );
  check(
    "layThanhPho KHÔNG có địa chỉ",
    layThanhPho({ ten: "Bình" }),
    "Chưa cập nhật",
  );

  check(
    "demSoThuocTinh({a:1,b:2,c:3}) = 3",
    demSoThuocTinh({ a: 1, b: 2, c: 3 }),
    3,
  );
  check(
    "layDanhSachGiaTri({a:1,b:2}) = [1,2]",
    layDanhSachGiaTri({ a: 1, b: 2 }),
    [1, 2],
  );

  summary();
}

chayKiemTra();

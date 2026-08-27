// ============================================================
// Bài 02: Biến và kiểu dữ liệu (Variables & Data Types)
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Biến là nơi lưu trữ dữ liệu tạm thời trong bộ nhớ khi chương
//   trình chạy. Trước 2015 (ES6), JS chỉ có `var` — một kiểu khai
//   báo biến "thoáng" tới mức gây ra rất nhiều bug (biến bị khai
//   báo trùng, rò rỉ ra ngoài block {}...). Cộng đồng lập trình
//   viên đã phàn nàn rất nhiều, nên ES6 (2015) bổ sung `let` và
//   `const` với quy tắc phạm vi (scope) rõ ràng, chặt chẽ hơn.
//   Ngày nay, code hiện đại gần như không dùng `var` nữa.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) var / let / const
//   - var   : phạm vi hàm (function scope), có thể khai báo lại, "hoisting" kỳ lạ. TRÁNH DÙNG.
//   - let   : phạm vi khối {} (block scope), có thể gán lại giá trị.
//   - const : phạm vi khối {}, KHÔNG thể gán lại (nhưng nếu là object/array, vẫn
//             sửa được nội dung bên trong — const chỉ khoá "cái tên trỏ tới đâu").
const PI = 3.14; // không đổi -> dùng const
let diem = 8; // sẽ thay đổi -> dùng let
diem = 9; // OK vì là let

// (b) Các kiểu dữ liệu nguyên thuỷ (primitive types) trong JS:
//   string, number, boolean, undefined, null, symbol, bigint
const vd_string = "Xin chào";
const vd_number = 42;
const vd_boolean = true;
let vd_undefined; // khai báo nhưng chưa gán -> giá trị mặc định là undefined
const vd_null = null; // gán "rỗng có chủ đích"

// (c) toán tử `typeof` cho biết kiểu dữ liệu của 1 giá trị
console.log(typeof vd_string); // "string"
console.log(typeof vd_number); // "number"
console.log(typeof vd_null); // "object" <- đây là 1 lỗi lịch sử nổi tiếng của JS!
// (Ngay từ bản 1995, null được biểu diễn nội bộ giống object nên typeof null
// trả về "object". Đây là bug đã tồn tại > 25 năm nhưng không thể sửa vì sửa sẽ
// làm hỏng hàng triệu website cũ đang dựa vào hành vi này.)

// (d) Template literal (chuỗi mẫu) dùng dấu backtick ` thay vì nháy đơn/kép,
// cho phép nhúng biến trực tiếp bằng ${...}
const ten = "Dương";
console.log(`Xin chào, ${ten}! Hôm nay bạn có ${diem} điểm.`);

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Khai báo biến `hoTen` bằng const, gán giá trị là tên của bạn (kiểu string)
const hoTen = ""; // <-- sửa giá trị này

// TODO 2: Khai báo biến `tuoi` bằng let, gán tuổi của bạn (kiểu number, > 0)
let tuoi = 0; // <-- sửa giá trị này

// TODO 3: Khai báo biến `dangHocJS` bằng const, gán giá trị boolean true
let dangHocJS; // <-- đổi thành const và gán giá trị true

// TODO 4: Khai báo biến `chuaXacDinh` nhưng KHÔNG gán giá trị gì (để nó là undefined)
let chuaXacDinh = "sai roi"; // <-- xoá phần gán, chỉ để `let chuaXacDinh;`

// TODO 5: Viết hàm `kieuDuLieuCua` nhận 1 tham số, trả về kết quả của typeof
function kieuDuLieuCua(giaTri) {
  // TODO: viết code ở đây, gợi ý dùng từ khoá `typeof`
}

// TODO 6: Dùng template literal để tạo câu chào, biến `loiChao` phải có dạng:
//   "Xin chào, <hoTen>! Bạn <tuoi> tuổi." (thay <hoTen> và <tuoi> bằng giá trị thật)
const loiChao = ""; // <-- sửa lại, dùng `${hoTen}` và `${tuoi}` bên trong backtick

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 02: BIẾN VÀ KIỂU DỮ LIỆU\n");

  check(
    "hoTen phải là chuỗi không rỗng",
    typeof hoTen === "string" && hoTen.length > 0,
    true,
  );
  check(
    "tuoi phải là số lớn hơn 0",
    typeof tuoi === "number" && tuoi > 0,
    true,
  );
  check("dangHocJS phải bằng true", dangHocJS, true);
  check("chuaXacDinh phải là undefined", chuaXacDinh, undefined);
  check("kieuDuLieuCua(123) trả về 'number'", kieuDuLieuCua(123), "number");
  check("kieuDuLieuCua('abc') trả về 'string'", kieuDuLieuCua("abc"), "string");
  check("kieuDuLieuCua(true) trả về 'boolean'", kieuDuLieuCua(true), "boolean");
  check(
    "loiChao đúng định dạng",
    loiChao,
    `Xin chào, ${hoTen}! Bạn ${tuoi} tuổi.`,
  );

  summary();
}

chayKiemTra();

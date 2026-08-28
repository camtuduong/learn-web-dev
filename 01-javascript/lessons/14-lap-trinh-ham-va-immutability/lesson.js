// ============================================================
// Bài 14: Lập trình hàm và Immutability
// ------------------------------------------------------------
// 📖 Vì sao bài này quan trọng với React/Node.js?
//   JavaScript cho phép coi hàm như dữ liệu: truyền hàm vào hàm khác,
//   trả về hàm mới, lưu hàm trong biến. Đây là nền tảng của:
//   - map/filter/reduce trong JS;
//   - middleware và callback trong Node.js;
//   - component, hook và state update trong React.
//
//   "Pure function" (hàm thuần) luôn cho cùng output với cùng input
//   và không gây side effect. Hàm thuần dễ test, dễ cache (memoize),
//   dễ suy luận hơn.
//
//   "Immutability" (bất biến) không có nghĩa dữ liệu không bao giờ
//   đổi; nó nghĩa là KHÔNG sửa object/array cũ tại chỗ. Thay vào đó,
//   tạo phiên bản mới. Vì object/array là reference value, câu lệnh
//   `const banSao = nguoiDung` chỉ copy địa chỉ — sửa banSao sẽ sửa
//   luôn nguoiDung. Spread chỉ copy nông; object lồng nhau cần copy
//   từng tầng. Đây là lý do React nhận biết state update đáng tin cậy.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Pure function, side effect và higher-order function
// ------------------------------------------------------------

function congThuan(a, b) {
  return a + b;
}
console.log("Pure function:", congThuan(2, 3), congThuan(2, 3));

let tongToanCuc = 0;
function congCoSideEffect(so) {
  tongToanCuc += so; // cùng input nhưng output/phần còn lại của chương trình phụ thuộc lần gọi
  return tongToanCuc;
}
console.log("Side effect:", congCoSideEffect(5), congCoSideEffect(5)); // 5 10

// Higher-order function: nhận hàm hoặc trả về hàm
function apDungBaLan(giaTri, ham) {
  return ham(ham(ham(giaTri)));
}
console.log(
  "Higher-order:",
  apDungBaLan(2, (so) => so * 2),
); // 16

// ------------------------------------------------------------
// 2. Immutability: shallow copy và nested update
// ------------------------------------------------------------

const nguoiDungGoc = {
  ten: "An",
  diaChi: { thanhPho: "Hà Nội", maBuuDien: "100000" },
};
const nguoiDungMoi = {
  ...nguoiDungGoc,
  diaChi: { ...nguoiDungGoc.diaChi, thanhPho: "Đà Nẵng" },
};
console.log(nguoiDungGoc.diaChi.thanhPho); // Hà Nội
console.log(nguoiDungMoi.diaChi.thanhPho); // Đà Nẵng

// ------------------------------------------------------------
// 3. Curry, compose và pipe
// ------------------------------------------------------------

// Curry biến f(a,b,c) thành f(a)(b)(c), cho phép cấu hình từng phần.
function congBaSo(a, b, c) {
  return a + b + c;
}
const congMot = (b, c) => congBaSo(10, b, c);
console.log("Partial application:", congMot(2, 3)); // 15

// compose chạy từ phải sang trái: compose(f, g)(x) = f(g(x))
function composeHaiHam(hamNgoai, hamTrong) {
  return (giaTri) => hamNgoai(hamTrong(giaTri));
}
const themDauCham = composeHaiHam(
  (s) => `${s}!`,
  (s) => s.toUpperCase(),
);
console.log("Compose:", themDauCham("hello")); // HELLO!

// ------------------------------------------------------------
// 4. Bài tập
// ------------------------------------------------------------

// TODO 1: Viết pure function `tinhTienSauThue(gia, thue = 0.1)` trả về
//   gia * (1 + thue), không sửa dữ liệu bên ngoài.
function tinhTienSauThue(gia, thue = 0.1) {
  // TODO: return gia * (1 + thue)
  return 0;
}

// TODO 2: Viết higher-order function `taoBoLocTheoKhoa(khoa, giaTri)` trả về
//   một predicate nhận object và trả về true khi object[khoa] === giaTri.
//   Ví dụ: const laAdmin = taoBoLocTheoKhoa("vaiTro", "admin");
function taoBoLocTheoKhoa(khoa, giaTri) {
  // TODO: return (doiTuong) => doiTuong[khoa] === giaTri
  return () => false;
}

// TODO 3: Viết `curry3(ham)` biến hàm 3 tham số thành 3 lần gọi:
//   curry3((a,b,c) => a+b+c)(1)(2)(3) === 6
function curry3(ham) {
  // TODO: return giaTriA => giaTriB => giaTriC => ham(giaTriA, giaTriB, giaTriC)
  return (_giaTriA) => (_giaTriB) => (_giaTriC) => undefined;
}

// TODO 4: Viết `compose(...cacHam)` chạy các hàm từ phải sang trái.
//   compose(uppercase, themDauCham)("hello") => "HELLO!"
function compose(...cacHam) {
  // TODO: dùng reduceRight hoặc reduce để thực hiện pipeline
  return (giaTri) => giaTri;
}

// TODO 5: Viết `capNhatNguoiDung(nguoiDung, patch)` trả về object MỚI với patch
//   được áp dụng, KHÔNG sửa object gốc (shallow immutable update).
function capNhatNguoiDung(nguoiDung, patch) {
  // TODO: return { ...nguoiDung, ...patch }
  return nguoiDung;
}

// TODO 6: Viết `capNhatThanhPho(nguoiDung, thanhPhoMoi)` cập nhật bất biến
//   thuộc tính lồng `diaChi.thanhPho`, giữ nguyên các thuộc tính khác ở mọi tầng.
function capNhatThanhPho(nguoiDung, thanhPhoMoi) {
  // TODO: dùng spread 2 tầng
  return nguoiDung;
}

// TODO 7: Viết `nhomTheo(arr, khoa)` dùng reduce để nhóm các object theo giá trị
//   của thuộc tính khoa. Ví dụ [{nhom:"a",x:1},{nhom:"b",x:2},{nhom:"a",x:3}]
//   => { a: [...], b: [...] }
function nhomTheo(arr, khoa) {
  // TODO: viết reduce
  return { a: [], b: [] };
}

// TODO 8: Viết `memoize(ham)` trả về hàm ghi nhớ kết quả theo 1 argument.
//   Dùng Map làm cache. Khi gọi lại cùng input, không gọi ham lần 2.
function memoize(ham) {
  // TODO: const cache = new Map(); return (giaTri) => { ... }
  return () => undefined;
}

// ------------------------------------------------------------
// 5. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 14: LẬP TRÌNH HÀM VÀ IMMUTABILITY\n");

  check("tinhTienSauThue(100, 0.1) = 110", tinhTienSauThue(100, 0.1), 110);
  check("tinhTienSauThue(200) = 220", tinhTienSauThue(200), 220);

  const laAdmin = taoBoLocTheoKhoa("vaiTro", "admin");
  check(
    "predicate closure nhận ra admin",
    laAdmin({ ten: "An", vaiTro: "admin" }),
    true,
  );
  check(
    "predicate closure loại user",
    laAdmin({ ten: "Bình", vaiTro: "user" }),
    false,
  );

  const congCurried = curry3((a, b, c) => a + b + c);
  check("curry3(1)(2)(3) = 6", congCurried(1)(2)(3), 6);

  const uppercase = (chuoi) => chuoi.toUpperCase();
  const themDauCham = (chuoi) => `${chuoi}!`;
  check(
    "compose chạy phải -> trái",
    compose(themDauCham, uppercase)("hello"),
    "HELLO!",
  );

  const goc = { ten: "An", tuoi: 20 };
  const daCapNhat = capNhatNguoiDung(goc, { tuoi: 21 });
  check("capNhatNguoiDung có tuổi mới", daCapNhat, { ten: "An", tuoi: 21 });
  check("capNhatNguoiDung không sửa gốc", goc, { ten: "An", tuoi: 20 });

  const gocLong = {
    ten: "An",
    diaChi: { thanhPho: "Hà Nội", maBuuDien: "100000" },
  };
  const capNhatLong = capNhatThanhPho(gocLong, "Huế");
  check("capNhatThanhPho đổi thành phố", capNhatLong.diaChi.thanhPho, "Huế");
  check(
    "capNhatThanhPho giữ mã bưu điện",
    capNhatLong.diaChi.maBuuDien,
    "100000",
  );
  check(
    "capNhatThanhPho không sửa object gốc",
    gocLong.diaChi.thanhPho,
    "Hà Nội",
  );

  const nhom = nhomTheo(
    [
      { nhom: "a", x: 1 },
      { nhom: "b", x: 2 },
      { nhom: "a", x: 3 },
    ],
    "nhom",
  );
  check("nhomTheo nhóm a có 2 phần tử", nhom.a.length, 2);
  check("nhomTheo nhóm b có 1 phần tử", nhom.b.length, 1);

  let soLanTinh = 0;
  const hamTon = memoize((so) => {
    soLanTinh += 1;
    return so * so;
  });
  check("memoize lần đầu = 25", hamTon(5), 25);
  check("memoize lần hai vẫn = 25", hamTon(5), 25);
  check("memoize chỉ tính thật 1 lần", soLanTinh, 1);

  summary();
}

chayKiemTra();

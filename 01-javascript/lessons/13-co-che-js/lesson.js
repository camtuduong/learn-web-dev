// ============================================================
// Bài 13: Cơ chế bên trong JavaScript
// ------------------------------------------------------------
// 📖 Tại sao bài này khó hơn các bài trước?
//   Cú pháp chỉ mô tả "viết thế nào". Muốn debug được code thật,
//   bạn cần hiểu engine đang làm gì phía sau:
//
//   1. Execution context và call stack
//      Mỗi lần gọi hàm, engine tạo một execution context chứa biến,
//      tham số và đường dẫn scope. Context mới được đẩy lên call
//      stack; hàm chạy xong thì bị pop ra. Stack overflow xảy ra
//      khi đệ quy/lồng gọi quá sâu.
//
//   2. Lexical scope và scope chain
//      Scope được quyết định bởi NƠI HÀM ĐƯỢC VIẾT, không phải nơi
//      nó được gọi. Khi tìm một biến, engine đi từ scope hiện tại
//      ra ngoài qua scope chain. Closure là việc giữ lại scope đó.
//
//   3. Hoisting và Temporal Dead Zone (TDZ)
//      Function declaration và `var` được engine xử lý trước khi
//      chạy body; `let`/`const` cũng được biết đến nhưng không được
//      truy cập trước dòng khai báo (TDZ), nên lỗi sớm và rõ hơn.
//
//   4. `this` không phụ thuộc lexical scope của hàm thường
//      Giá trị `this` chủ yếu do CÁCH GỌI quyết định:
//      obj.fn() -> obj; fn() -> undefined ở strict mode; call/apply/
//      bind -> object bạn truyền vào. Arrow function không có this
//      riêng, nó mượn this của scope bên ngoài.
//
//   5. Prototype chain
//      Object không tìm thấy thuộc tính own sẽ tiếp tục tìm ở
//      Object.getPrototypeOf(object), rồi prototype của prototype.
//      `class` chỉ là cú pháp dễ đọc hơn trên cơ chế prototype này.
//
//   Mở DevTools → Sources/Console, đặt breakpoint và quan sát Call
//   Stack là cách học phần này tốt hơn việc chỉ đọc định nghĩa.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Quan sát hoisting, scope và closure
// ------------------------------------------------------------

// Function declaration được gọi trước dòng khai báo vẫn chạy được.
console.log("Function hoisting:", goiTruocKhiKhaiBao());
function goiTruocKhiKhaiBao() {
  return "hàm đã được engine biết trước";
}

// `var` có function scope, nên không bị giới hạn bởi block.
function minhHoaVar() {
  if (true) {
    var bienVar = "tôi lọt ra ngoài block";
  }
  return bienVar;
}
console.log("var:", minhHoaVar());

// `let`/`const` có block scope và có TDZ trước dòng khai báo.
function minhHoaLet() {
  if (true) {
    let bienLet = "tôi chỉ sống trong block";
    return bienLet;
  }
}
console.log("let:", minhHoaLet());

// Closure: hàm bên trong nhớ biến của scope nơi nó được tạo.
function taoBoDemMau() {
  let giaTri = 0;
  return () => ++giaTri;
}
const boDemMau = taoBoDemMau();
console.log("closure:", boDemMau(), boDemMau()); // 1 2

// ------------------------------------------------------------
// 2. Quan sát `this`: call site và arrow function
// ------------------------------------------------------------

const mayTinh = {
  heSo: 10,
  nhan(so) {
    return this.heSo * so;
  },
};
console.log("this trong method:", mayTinh.nhan(3)); // 30

const nhanDaTach = mayTinh.nhan;
console.log("Hàm đã tách:", nhanDaTach.call({ heSo: 7 }, 3)); // 21
console.log("bind:", mayTinh.nhan.bind({ heSo: 4 })(3)); // 12

// Arrow function không tạo `this` riêng; nó lấy this của scope bên ngoài.
function taoMayTinh(heSo) {
  return {
    heSo,
    nhan: (so) => heSo * so,
  };
}
console.log("arrow giữ biến scope:", taoMayTinh(5).nhan(2)); // 10

// ------------------------------------------------------------
// 3. Quan sát prototype chain và property descriptor
// ------------------------------------------------------------

function TaiKhoanMau(ten) {
  this.ten = ten;
}
TaiKhoanMau.prototype.chao = function () {
  return `Xin chào, ${this.ten}!`;
};
const taiKhoanMau = new TaiKhoanMau("An");
console.log(taiKhoanMau.chao());
console.log("own property?", Object.hasOwn(taiKhoanMau, "chao")); // false: chao nằm trên prototype
console.log("instanceof?", taiKhoanMau instanceof TaiKhoanMau); // true

const doiTuongChiDoc = {};
Object.defineProperty(doiTuongChiDoc, "id", {
  value: 101,
  writable: false,
  enumerable: true,
  configurable: false,
});
console.log(
  "descriptor:",
  Object.getOwnPropertyDescriptor(doiTuongChiDoc, "id"),
);

// ------------------------------------------------------------
// 4. Bài tập
// ------------------------------------------------------------

// TODO 1: Viết closure `taoBoDem(batDau = 0)` trả về object có 3 method:
//   - tang(): tăng giá trị lên 1 và trả về giá trị mới
//   - layGiaTri(): trả về giá trị hiện tại
//   - datLai(): gán lại về batDau và trả về giá trị mới
//   Biến giá trị phải nằm bên trong closure, không được expose trực tiếp.
function taoBoDem(batDau = 0) {
  let giaTri = batDau;
  return {
    tang() {
      // TODO: giaTri += 1; return giaTri;
      return giaTri;
    },
    layGiaTri() {
      // TODO: return giaTri;
      return giaTri;
    },
    datLai() {
      // TODO: giaTri = batDau; return giaTri;
      return giaTri;
    },
  };
}

// TODO 2: Viết `taoHamDaGanThis(doiTuong, tenPhuongThuc)` trả về hàm đã bind
//   đúng doiTuong. Ví dụ: taoHamDaGanThis(mayTinh, "nhan")(3) phải dùng
//   mayTinh.heSo, kể cả khi hàm bị tách ra biến riêng.
function taoHamDaGanThis(doiTuong, tenPhuongThuc) {
  // TODO: return doiTuong[tenPhuongThuc].bind(doiTuong)
  return () => undefined;
}

// TODO 3: Dùng prototype (không dùng class) tạo `taoNguoi(ten, tuoi)` trả về
//   object có own properties ten/tuoi và dùng chung method `gioiThieu()` trên
//   prototype. Method phải trả về "Tôi là <ten>, <tuoi> tuổi."
const nguoiPrototype = {
  gioiThieu() {
    // TODO: return `Tôi là ${this.ten}, ${this.tuoi} tuổi.`
    return "";
  },
};

function taoNguoi(ten, tuoi) {
  // TODO: const nguoi = Object.create(nguoiPrototype); gán ten/tuoi; return nguoi
  return Object.create(nguoiPrototype);
}

// TODO 4: Viết `taoDoiTuongChiDoc(id, ten)` dùng Object.defineProperty để tạo
//   object có `id` không thể sửa (writable: false) nhưng `ten` có thể sửa.
function taoDoiTuongChiDoc(id, ten) {
  const doiTuong = { ten };
  // TODO: defineProperty cho id với value: id, writable: false, enumerable: true
  return doiTuong;
}

// TODO 5: Viết `taoProxyKiemTraSoDu(soDuBanDau)` trả về Proxy bọc object
//   { soDu: soDuBanDau }. Proxy phải chặn set soDu: nếu giá trị mới < 0
//   thì throw Error("Số dư không thể âm"), ngược lại cho phép gán.
function taoProxyKiemTraSoDu(soDuBanDau) {
  const taiKhoan = { soDu: soDuBanDau };
  // TODO: return new Proxy(taiKhoan, { set(target, property, value) { ... } })
  return taiKhoan;
}

// TODO 6: Viết `layDuongDanScope()` trả về chuỗi "scope trong -> scope ngoài"
//   bằng cách tạo một hàm lồng nhau sử dụng biến `tenScope` của hàm cha.
function layDuongDanScope() {
  const tenScope = "scope ngoài";
  function scopeTrong() {
    // TODO: return `scope trong -> ${tenScope}`;
    return "";
  }
  return scopeTrong();
}

// ------------------------------------------------------------
// 5. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra() {
  console.log("📚 BÀI 13: CƠ CHẾ BÊN TRONG JAVASCRIPT\n");

  const boDem = taoBoDem(10);
  check("closure tang() lần 1 = 11", boDem.tang(), 11);
  check("closure giữ state, tang() lần 2 = 12", boDem.tang(), 12);
  check("closure layGiaTri() = 12", boDem.layGiaTri(), 12);
  check("closure datLai() = 10", boDem.datLai(), 10);

  const hamDaGan = taoHamDaGanThis({ heSo: 6 }, "nhan");
  // object test cần method nhan, tạo riêng để không phụ thuộc mayTinh mẫu
  const phepNhan = {
    heSo: 6,
    nhan(so) {
      return this.heSo * so;
    },
  };
  const hamDaGanDung = taoHamDaGanThis(phepNhan, "nhan");
  void hamDaGan;
  check("bind giữ đúng this khi tách hàm", hamDaGanDung(4), 24);

  const nguoi = taoNguoi("Bình", 22);
  check("Object.create có own property ten", Object.hasOwn(nguoi, "ten"), true);
  check(
    "method nằm trên prototype dùng được",
    nguoi.gioiThieu(),
    "Tôi là Bình, 22 tuổi.",
  );
  check(
    "2 object dùng chung cùng method prototype",
    taoNguoi("Chi", 20).gioiThieu(),
    "Tôi là Chi, 20 tuổi.",
  );

  const chiDoc = taoDoiTuongChiDoc(7, "bản ghi");
  chiDoc.id = 99;
  check("property descriptor writable=false bảo vệ id", chiDoc.id, 7);
  chiDoc.ten = "đã sửa";
  check("ten vẫn có thể sửa", chiDoc.ten, "đã sửa");

  const proxy = taoProxyKiemTraSoDu(100);
  proxy.soDu = 150;
  check("Proxy cho phép số dư hợp lệ", proxy.soDu, 150);
  let proxyDaChan = false;
  try {
    proxy.soDu = -1;
  } catch (loi) {
    proxyDaChan = loi.message === "Số dư không thể âm";
  }
  check("Proxy chặn số dư âm", proxyDaChan, true);

  check(
    "scope chain tìm thấy biến của hàm cha",
    layDuongDanScope(),
    "scope trong -> scope ngoài",
  );

  summary();
}

chayKiemTra();

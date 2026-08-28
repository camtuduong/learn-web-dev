// ĐÁP ÁN — Bài 13: Cơ chế bên trong JavaScript
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function taoBoDem(batDau = 0) {
  let giaTri = batDau;
  return {
    tang() {
      giaTri += 1;
      return giaTri;
    },
    layGiaTri() {
      return giaTri;
    },
    datLai() {
      giaTri = batDau;
      return giaTri;
    },
  };
}

function taoHamDaGanThis(doiTuong, tenPhuongThuc) {
  return doiTuong[tenPhuongThuc].bind(doiTuong);
}

const nguoiPrototype = {
  gioiThieu() {
    return `Tôi là ${this.ten}, ${this.tuoi} tuổi.`;
  },
};

function taoNguoi(ten, tuoi) {
  const nguoi = Object.create(nguoiPrototype);
  nguoi.ten = ten;
  nguoi.tuoi = tuoi;
  return nguoi;
}

function taoDoiTuongChiDoc(id, ten) {
  const doiTuong = { ten };
  Object.defineProperty(doiTuong, "id", {
    value: id,
    writable: false,
    enumerable: true,
    configurable: false,
  });
  return doiTuong;
}

function taoProxyKiemTraSoDu(soDuBanDau) {
  const taiKhoan = { soDu: soDuBanDau };
  return new Proxy(taiKhoan, {
    set(target, property, value) {
      if (property === "soDu" && value < 0) {
        throw new Error("Số dư không thể âm");
      }
      target[property] = value;
      return true;
    },
  });
}

function layDuongDanScope() {
  const tenScope = "scope ngoài";
  function scopeTrong() {
    return `scope trong -> ${tenScope}`;
  }
  return scopeTrong();
}

function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 13: CƠ CHẾ BÊN TRONG JAVASCRIPT\n");

  const boDem = taoBoDem(10);
  check("closure tang() lần 1 = 11", boDem.tang(), 11);
  check("closure giữ state, tang() lần 2 = 12", boDem.tang(), 12);
  check("closure layGiaTri() = 12", boDem.layGiaTri(), 12);
  check("closure datLai() = 10", boDem.datLai(), 10);

  const phepNhan = {
    heSo: 6,
    nhan(so) {
      return this.heSo * so;
    },
  };
  const hamDaGanDung = taoHamDaGanThis(phepNhan, "nhan");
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
  try {
    chiDoc.id = 99;
  } catch {
    // Strict mode ném lỗi khi gán vào property không writable.
  }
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

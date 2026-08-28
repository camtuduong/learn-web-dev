// ============================================================
// Bài 16: Xử lý lỗi và Testing không cần framework
// ------------------------------------------------------------
// 📖 Lỗi trong chương trình không chỉ là "try/catch cho hết đỏ":
//
//   1. Lỗi lập trình (programmer error): gọi sai API, typo, invariant
//      bị phá. Thường phải sửa code, không nên âm thầm nuốt lỗi.
//   2. Lỗi dữ liệu/người dùng: JSON sai, email sai, thiếu trường.
//      Nên trả về lỗi có cấu trúc để UI/API hiển thị rõ ràng.
//   3. Lỗi vận hành (operational): mạng timeout, database tạm down.
//      Có thể retry, fallback, log và báo người dùng.
//
//   `throw` dừng luồng hiện tại và đi ngược call stack tìm catch.
//   `finally` chạy dù thành công hay thất bại, phù hợp để đóng file,
//   trả connection về pool, xoá lock. Error nên có message, name,
//   stack; Error hiện đại còn có `cause` để giữ lỗi gốc.
//
//   Testing theo mô hình AAA:
//     Arrange — chuẩn bị dữ liệu/dependency
//     Act     — gọi hàm cần test
//     Assert  — so sánh kết quả với mong đợi
//   Dependency injection (truyền repository/API vào hàm) giúp test
//   không cần mạng/DB thật: dùng một test double (fake/spy) thay thế.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Ví dụ: Error, finally, Error cause
// ------------------------------------------------------------

function docSoDu(duLieu) {
  try {
    if (typeof duLieu !== "number") {
      throw new TypeError("Số dư phải là number");
    }
    if (duLieu < 0) {
      throw new RangeError("Số dư không thể âm");
    }
    return duLieu;
  } finally {
    console.log("finally luôn chạy sau docSoDu");
  }
}
console.log("Số dư hợp lệ:", docSoDu(100));
try {
  docSoDu("100");
} catch (loi) {
  console.log("Bắt lỗi có chủ đích:", loi.name, loi.message);
}

function docTuNguon() {
  try {
    throw new Error("Database timeout");
  } catch (loiGoc) {
    throw new Error("Không thể đọc hồ sơ người dùng", { cause: loiGoc });
  }
}
try {
  docTuNguon();
} catch (loi) {
  console.log("Lỗi bọc:", loi.message, "| nguyên nhân:", loi.cause?.message);
}

// ------------------------------------------------------------
// 2. Bài tập
// ------------------------------------------------------------

// TODO 1: Viết `parseJSONAnToan(chuoi)` trả về Result object:
//   - JSON hợp lệ: { ok: true, value: <giá trị đã parse> }
//   - JSON sai: { ok: false, error: <Error object> }
//   Không được để lỗi văng ra ngoài hàm.
function parseJSONAnToan(chuoi) {
  // TODO: try/catch JSON.parse
  return { ok: false, error: new Error("Chưa cài đặt") };
}

// TODO 2: Viết `validateNguoiDung(nguoiDung)` trả về mảng lỗi string:
//   - thiếu/không phải string ten -> "Tên bắt buộc"
//   - email không phải string hoặc không chứa "@" -> "Email không hợp lệ"
//   - tuoi không phải number hoặc < 18 -> "Tuổi phải từ 18"
//   Nếu không lỗi, trả về [] . Không throw vì đây là lỗi dữ liệu người dùng.
function validateNguoiDung(nguoiDung) {
  // TODO: tạo errors=[], kiểm tra từng field, return errors
  return [];
}

// TODO 3: Hoàn thiện custom Error `LoiValidation`:
//   - kế thừa Error
//   - constructor(field, message): gọi super(message), gán this.name = "LoiValidation"
//     và this.field = field
class LoiValidation extends Error {
  // TODO: viết constructor
}

// TODO 4: Viết `chayVaBaoLoi(hanhDong, context)`:
//   chạy hàm hanhDong trong try/catch. Nếu thành công trả kết quả.
//   Nếu lỗi, ném Error mới với message `${context}: ${loi.message}` và
//   giữ lỗi cũ trong option `{ cause: loi }`.
function chayVaBaoLoi(hanhDong, context) {
  // TODO
  return undefined;
}

// TODO 5: Dependency injection — viết async `layTenNguoiDung(id, repository)`:
//   gọi `repository.findById(id)`. Nếu không tìm thấy (null/undefined),
//   throw Error("Không tìm thấy người dùng"). Nếu có, return user.ten.
//   Không tự import DB/network bên trong hàm.
async function layTenNguoiDung(id, repository) {
  // TODO
  return "";
}

// TODO 6: Viết `taoSpy(hanhDong)` trả về object:
//   - `goi(...args)`: tăng số lần gọi, lưu args, gọi hanhDong(...args), return kết quả
//   - `soLanGoi()`: trả về số lần đã gọi
//   - `cacArgs()`: trả về mảng các mảng args đã nhận
//   Đây là test double dạng spy để kiểm tra một dependency được gọi đúng chưa.
function taoSpy(hanhDong) {
  // TODO
  return {
    goi: () => undefined,
    soLanGoi: () => 0,
    cacArgs: () => [],
  };
}

// TODO 7: Viết `assertThat(dieuKien, thongBao)`:
//   nếu dieuKien là false, throw Error(thongBao); nếu true return true.
function assertThat(dieuKien, thongBao) {
  // TODO
  return false;
}

// TODO 8: Viết `chayNhieuTest(cacTest)` nhận object { ten: string, ham: () => void }[]:
//   chạy từng ham, trả về { passed: number, failed: number, errors: string[] }.
//   Test pass nếu không throw; fail nếu throw, thêm `${ten}: ${loi.message}` vào errors.
function chayNhieuTest(cacTest) {
  // TODO
  return { passed: 0, failed: 0, errors: [] };
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
async function chayKiemTra() {
  console.log("\n📚 BÀI 16: XỬ LÝ LỖI VÀ TESTING\n");

  const jsonDung = parseJSONAnToan('{"ten":"An","tuoi":20}');
  check("parseJSONAnToan JSON hợp lệ", jsonDung.ok, true);
  check(
    "parseJSONAnToan lấy đúng value",
    jsonDung.ok ? jsonDung.value.ten : "",
    "An",
  );

  const jsonSai = parseJSONAnToan("{sai json}");
  check("parseJSONAnToan JSON sai không throw", jsonSai.ok, false);
  check(
    "parseJSONAnToan JSON sai trả Error",
    jsonSai.ok ? false : jsonSai.error instanceof Error,
    true,
  );

  check(
    "validate user hợp lệ trả []",
    validateNguoiDung({ ten: "An", email: "an@example.com", tuoi: 20 }),
    [],
  );
  check(
    "validate user thiếu tên",
    validateNguoiDung({ email: "an@example.com", tuoi: 20 }),
    ["Tên bắt buộc"],
  );
  check(
    "validate user nhiều lỗi",
    validateNguoiDung({ ten: "", email: "sai", tuoi: 10 }),
    ["Tên bắt buộc", "Email không hợp lệ", "Tuổi phải từ 18"],
  );

  const loi = new LoiValidation("email", "Email không hợp lệ");
  check("custom error có name", loi.name, "LoiValidation");
  check("custom error có field", loi.field, "email");
  check("custom error là instance Error", loi instanceof Error, true);

  check(
    "chayVaBaoLoi giữ kết quả khi thành công",
    chayVaBaoLoi(() => 42, "Tính toán"),
    42,
  );
  let loiDaBoc = false;
  try {
    chayVaBaoLoi(() => {
      throw new Error("mất kết nối");
    }, "Đọc API");
  } catch (loiBoc) {
    loiDaBoc =
      loiBoc.message === "Đọc API: mất kết nối" &&
      loiBoc.cause?.message === "mất kết nối";
  }
  check("chayVaBaoLoi bọc lỗi và giữ cause", loiDaBoc, true);

  const repositoryFake = {
    findById: async (id) => (id === 1 ? { ten: "An" } : null),
  };
  check(
    "dependency injection tìm thấy user",
    await layTenNguoiDung(1, repositoryFake),
    "An",
  );
  let khongTimThay = false;
  try {
    await layTenNguoiDung(99, repositoryFake);
  } catch (loiKhongCo) {
    khongTimThay = loiKhongCo.message === "Không tìm thấy người dùng";
  }
  check("dependency injection xử lý không tìm thấy", khongTimThay, true);

  let spyRun = 0;
  const spy = taoSpy((so) => {
    spyRun += 1;
    return so * 2;
  });
  check("spy trả kết quả dependency", spy.goi(5), 10);
  spy.goi(7);
  check("spy đếm đúng số lần gọi", spy.soLanGoi(), 2);
  check("spy lưu arguments", spy.cacArgs(), [[5], [7]]);
  check("dependency thật chỉ chạy qua spy", spyRun, 2);

  check("assertThat điều kiện đúng", assertThat(true, "không được thấy"), true);
  let assertionDaBat = false;
  try {
    assertThat(false, "Giá trị sai");
  } catch (loiAssert) {
    assertionDaBat = loiAssert.message === "Giá trị sai";
  }
  check("assertThat điều kiện sai ném lỗi", assertionDaBat, true);

  const tongKetTest = chayNhieuTest([
    { ten: "test pass", ham: () => assertThat(1 + 1 === 2, "sai") },
    {
      ten: "test fail",
      ham: () => {
        throw new Error("lỗi mong đợi");
      },
    },
    { ten: "test pass 2", ham: () => {} },
  ]);
  check("test runner đếm passed", tongKetTest.passed, 2);
  check("test runner đếm failed", tongKetTest.failed, 1);
  check("test runner lưu lỗi", tongKetTest.errors, ["test fail: lỗi mong đợi"]);

  summary();
}

await chayKiemTra();

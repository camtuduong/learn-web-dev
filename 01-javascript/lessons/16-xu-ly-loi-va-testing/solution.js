// ĐÁP ÁN — Bài 16: Xử lý lỗi và Testing
// Xem file lesson.js để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

function parseJSONAnToan(chuoi) {
  try {
    return { ok: true, value: JSON.parse(chuoi) };
  } catch (error) {
    return { ok: false, error };
  }
}

function validateNguoiDung(nguoiDung) {
  const errors = [];
  if (typeof nguoiDung?.ten !== "string" || !nguoiDung.ten.trim())
    errors.push("Tên bắt buộc");
  if (typeof nguoiDung?.email !== "string" || !nguoiDung.email.includes("@"))
    errors.push("Email không hợp lệ");
  if (typeof nguoiDung?.tuoi !== "number" || nguoiDung.tuoi < 18)
    errors.push("Tuổi phải từ 18");
  return errors;
}

class LoiValidation extends Error {
  constructor(field, message) {
    super(message);
    this.name = "LoiValidation";
    this.field = field;
  }
}

function chayVaBaoLoi(hanhDong, context) {
  try {
    return hanhDong();
  } catch (loi) {
    throw new Error(`${context}: ${loi.message}`, { cause: loi });
  }
}

async function layTenNguoiDung(id, repository) {
  const user = await repository.findById(id);
  if (!user) throw new Error("Không tìm thấy người dùng");
  return user.ten;
}

function taoSpy(hanhDong) {
  let soLan = 0;
  const argumentsList = [];
  return {
    goi(...args) {
      soLan += 1;
      argumentsList.push(args);
      return hanhDong(...args);
    },
    soLanGoi() {
      return soLan;
    },
    cacArgs() {
      return argumentsList;
    },
  };
}

function assertThat(dieuKien, thongBao) {
  if (!dieuKien) throw new Error(thongBao);
  return true;
}

function chayNhieuTest(cacTest) {
  const ketQua = { passed: 0, failed: 0, errors: [] };
  for (const testItem of cacTest) {
    try {
      testItem.ham();
      ketQua.passed += 1;
    } catch (loi) {
      ketQua.failed += 1;
      ketQua.errors.push(`${testItem.ten}: ${loi.message}`);
    }
  }
  return ketQua;
}

async function chayKiemTra() {
  console.log("📚 ĐÁP ÁN BÀI 16: XỬ LÝ LỖI VÀ TESTING\n");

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

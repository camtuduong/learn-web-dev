// ĐÁP ÁN — Bài 11: Type Guard và Runtime Validation

import { check, summary } from "../../helpers/check.js";

interface NguoiDung {
  id: number;
  ten: string;
  email: string;
}

function laNguoiDung(value: unknown): value is NguoiDung {
  if (!value || typeof value !== "object") return false;
  const object = value as Record<string, unknown>;
  return (
    typeof object.id === "number" &&
    typeof object.ten === "string" &&
    typeof object.email === "string"
  );
}

function assertNguoiDung(value: unknown): asserts value is NguoiDung {
  if (!laNguoiDung(value)) throw new Error("Dữ liệu người dùng không hợp lệ");
}

type KetQua<T> = { ok: true; value: T } | { ok: false; errors: string[] };

function validateNguoiDung(value: unknown): KetQua<NguoiDung> {
  const errors: string[] = [];
  if (!value || typeof value !== "object")
    return { ok: false, errors: ["Phải là object"] };
  const object = value as Record<string, unknown>;
  if (typeof object.id !== "number") errors.push("id phải là number");
  if (typeof object.ten !== "string" || object.ten.trim() === "")
    errors.push("ten bắt buộc");
  if (typeof object.email !== "string" || !object.email.includes("@"))
    errors.push("email không hợp lệ");
  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, value: object as unknown as NguoiDung };
}

function laMangCua<T>(
  value: unknown,
  guard: (item: unknown) => item is T,
): value is T[] {
  return Array.isArray(value) && value.every(guard);
}

function docNguoiDung(value: unknown): string {
  assertNguoiDung(value);
  return `${value.ten} <${value.email}>`;
}

type TrangThai = "cho_xu_ly" | "dang_xu_ly" | "hoan_thanh";
function assertKhongTheXayRa(value: never): never {
  throw new Error(`Trạng thái chưa được xử lý: ${String(value)}`);
}
function moTaTrangThai(trangThai: TrangThai): string {
  switch (trangThai) {
    case "cho_xu_ly":
      return "Đang chờ";
    case "dang_xu_ly":
      return "Đang xử lý";
    case "hoan_thanh":
      return "Đã hoàn thành";
    default:
      return assertKhongTheXayRa(trangThai);
  }
}

function locTheoGuard<T>(
  values: unknown[],
  guard: (value: unknown) => value is T,
): T[] {
  return values.filter(guard);
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 11: TYPE GUARD VÀ RUNTIME VALIDATION\n");
  const hopLe: unknown = { id: 1, ten: "An", email: "an@example.com" };
  const sai: unknown = { id: "1", ten: "An" };
  check("laNguoiDung nhận object hợp lệ", laNguoiDung(hopLe), true);
  check("laNguoiDung loại object sai kiểu", laNguoiDung(sai), false);
  check("laNguoiDung loại null", laNguoiDung(null), false);
  const ketQuaHopLe = validateNguoiDung(hopLe);
  check("validate hợp lệ ok=true", ketQuaHopLe.ok, true);
  check(
    "validate giữ value đúng",
    ketQuaHopLe.ok ? ketQuaHopLe.value.ten : "",
    "An",
  );
  const ketQuaSai = validateNguoiDung({ id: "sai", ten: "", email: "x" });
  check("validate sai ok=false", ketQuaSai.ok, false);
  check(
    "validate thu thập 3 lỗi",
    !ketQuaSai.ok ? ketQuaSai.errors.length : 0,
    3,
  );
  check(
    "assertNguoiDung cho phép dữ liệu hợp lệ",
    docNguoiDung(hopLe),
    "An <an@example.com>",
  );
  let assertionDaBat = false;
  try {
    docNguoiDung(sai);
  } catch (loi) {
    assertionDaBat = loi instanceof Error;
  }
  check("assertNguoiDung throw với dữ liệu sai", assertionDaBat, true);
  check("laMangCua nhận mảng NguoiDung", laMangCua([hopLe], laNguoiDung), true);
  check(
    "laMangCua loại mảng có phần tử sai",
    laMangCua([hopLe, sai], laNguoiDung),
    false,
  );
  check("moTaTrangThai cho_xu_ly", moTaTrangThai("cho_xu_ly"), "Đang chờ");
  check("moTaTrangThai dang_xu_ly", moTaTrangThai("dang_xu_ly"), "Đang xử lý");
  check(
    "moTaTrangThai hoan_thanh",
    moTaTrangThai("hoan_thanh"),
    "Đã hoàn thành",
  );
  const values: unknown[] = [1, "2", 3, null, 4];
  const numbers = locTheoGuard(
    values,
    (value): value is number => typeof value === "number",
  );
  check("locTheoGuard lấy đúng số", numbers, [1, 3, 4]);
  summary();
}

chayKiemTra();

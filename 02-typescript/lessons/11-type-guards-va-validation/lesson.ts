// ============================================================
// Bài 11: Type Guard và Runtime Validation
// ------------------------------------------------------------
// 📖 TypeScript chỉ tồn tại lúc compile time. Dữ liệu từ API, JSON,
//   localStorage hoặc người dùng đi vào chương trình lúc runtime nên
//   TypeScript KHÔNG thể tự bảo đảm nó đúng kiểu. Đây là ranh giới
//   quan trọng nhất của ứng dụng thật:
//
//   unknown -> kiểm tra runtime -> kiểu dữ liệu an toàn
//
//   `as User` không kiểm tra gì cả; nó chỉ bảo compiler "hãy tin tôi".
//   Type guard (hàm trả về `value is User`) mới thật sự thu hẹp kiểu.
//   Bài này mô phỏng validation ở tầng API, gần với dữ liệu backend
//   trả về cho fastchat-frontend.
// ============================================================

import { check, summary } from "../../helpers/check.js";

interface NguoiDung {
  id: number;
  ten: string;
  email: string;
}

// Type predicate: sau khi true, TypeScript biết value là NguoiDung
function laNguoiDung(value: unknown): value is NguoiDung {
  // TODO 1: kiểm tra value là object khác null, id là number, ten/email là string
  return false;
}

// Assertion function: nếu hàm không throw, TypeScript coi value là NguoiDung
function assertNguoiDung(value: unknown): asserts value is NguoiDung {
  // TODO 2: nếu !laNguoiDung(value), throw Error("Dữ liệu người dùng không hợp lệ")
}

// Discriminated union cho kết quả validation
type KetQua<T> = { ok: true; value: T } | { ok: false; errors: string[] };

// TODO 3: validate object unknown thành KetQua<NguoiDung>.
//   Không throw: dữ liệu người dùng sai là kết quả bình thường cần trả về.
function validateNguoiDung(value: unknown): KetQua<NguoiDung> {
  // TODO: thu thập tất cả lỗi, không dừng ở lỗi đầu tiên
  return { ok: false, errors: ["Chưa cài đặt"] };
}

// TODO 4: Viết type guard `laMangCua<T>(value: unknown, guard: (item: unknown) => item is T): value is T[]`
//   kiểm tra value là array và MỌI phần tử đều qua guard.
function laMangCua<T>(
  value: unknown,
  guard: (item: unknown) => item is T,
): value is T[] {
  // TODO
  return false;
}

// TODO 5: Viết `docNguoiDung(value: unknown): string`:
//   - gọi assertNguoiDung(value)
//   - sau assertion, return `${value.ten} <${value.email}>`
//   - để lỗi validation throw ra ngoài (đây là programmer/system boundary error)
function docNguoiDung(value: unknown): string {
  // TODO
  return "";
}

// TODO 6: Viết exhaustive check cho trạng thái:
type TrangThai = "cho_xu_ly" | "dang_xu_ly" | "hoan_thanh";
function assertKhongTheXayRa(value: never): never {
  throw new Error(`Trạng thái chưa được xử lý: ${String(value)}`);
}
function moTaTrangThai(trangThai: TrangThai): string {
  // TODO: xử lý đủ 3 case; cuối hàm return assertKhongTheXayRa(trangThai)
  return "";
}

// TODO 7: Viết generic `locTheoGuard<T>(values: unknown[], guard): T[]`
//   dùng type guard để lọc mảng unknown thành mảng T an toàn.
function locTheoGuard<T>(
  values: unknown[],
  guard: (value: unknown) => value is T,
): T[] {
  // TODO
  return [];
}

function chayKiemTra(): void {
  console.log("📚 BÀI 11: TYPE GUARD VÀ RUNTIME VALIDATION\n");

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

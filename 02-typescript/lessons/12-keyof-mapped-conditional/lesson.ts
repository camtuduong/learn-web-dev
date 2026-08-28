// ============================================================
// Bài 12: keyof, Indexed Access, Mapped và Conditional Types
// ------------------------------------------------------------
// 📖 Đây là chỗ TypeScript bắt đầu trở thành một "ngôn ngữ mô tả
//   kiểu" chứ không chỉ là JS có annotation. Ta có thể đọc một
//   object type rồi tự sinh type mới từ nó:
//
//   - keyof T: union các key của T
//   - T[K]: kiểu của thuộc tính K
//   - mapped type: lặp qua từng key để đổi modifier/kiểu
//   - conditional type: nếu T thoả điều kiện thì chọn kiểu A, ngược lại B
//   Những kỹ thuật này đứng sau `Partial`, `Pick`, API client và
//   nhiều thư viện typed mà bạn sẽ dùng trong dự án thật.
// ============================================================

import { check, summary } from "../../helpers/check.js";

interface CauHinh {
  host: string;
  port: number;
  debug: boolean;
}

// keyof: chỉ nhận đúng "host" | "port" | "debug"
type KhoaCauHinh = keyof CauHinh;

function layGiaTri<T, K extends keyof T>(object: T, key: K): T[K] {
  // TODO 1: return object[key]
  throw new Error("Chưa cài đặt");
}

// Mapped type: biến mọi field thành readonly, tuỳ chọn và nullable
type CauHinhChiDoc = {
  // TODO 2: [K in keyof CauHinh]?: Readonly<CauHinh[K]> | null
};

// Conditional type: lấy kiểu phần tử nếu T là array, ngược lại giữ T
type PhanTu<T> = T extends Array<infer Item> ? Item : T;

// TODO 3: Viết type `LaChuoi<T>` trả về true/false literal type:
//   nếu T extends string -> true, ngược lại -> false
type LaChuoi<T> = never;

// TODO 4: Viết generic `layPhanTuDau<T>(values: T[]): PhanTu<T[]> | undefined`
//   trả về values[0]
function layPhanTuDau<T>(values: T[]): PhanTu<T[]> | undefined {
  // TODO
  return undefined;
}

// Template literal type: chỉ cho phép event name hợp lệ
type KhoaNguoiDung = "id" | "ten" | "email";
type SuKienNguoiDung = `${KhoaNguoiDung}Changed`;

// TODO 5: Viết type mapped `Nullable<T>` biến tất cả thuộc tính của T
//   thành kiểu gốc | null, vẫn giữ nguyên key
type Nullable<T> = {
  // TODO: [K in keyof T]: T[K] | null
};

interface NguoiDung {
  id: number;
  ten: string;
  email: string;
}

// TODO 6: Viết `taoPatchNguoiDung(patch: Nullable<Partial<NguoiDung>>): number`
//   đếm số key có giá trị khác undefined trong patch.
function taoPatchNguoiDung(patch: Nullable<Partial<NguoiDung>>): number {
  // TODO
  return 0;
}

// TODO 7: Viết type `ChiLaString<T>` lấy ra union key của T có value là string.
//   Gợi ý: [K in keyof T]: T[K] extends string ? K : never, rồi dùng [keyof T]
type ChiLaString<T> = never;
type KhoaStringCuaNguoiDung = ChiLaString<NguoiDung>;

function chayKiemTra(): void {
  console.log("📚 BÀI 12: KEYOF, MAPPED VÀ CONDITIONAL TYPES\n");

  const config: CauHinh = { host: "localhost", port: 3000, debug: true };
  check(
    "layGiaTri đọc string theo keyof",
    layGiaTri(config, "host"),
    "localhost",
  );
  check(
    "layGiaTri đọc number theo indexed access",
    layGiaTri(config, "port"),
    3000,
  );

  const chiDoc: CauHinhChiDoc = { host: "api", debug: null };
  check("mapped type cho phép field tuỳ chọn", chiDoc.host, "api");
  check("mapped type giữ kiểu field + null", chiDoc.debug, null);

  check("layPhanTuDau suy ra number", layPhanTuDau([10, 20]), 10);
  check("layPhanTuDau mảng rỗng", layPhanTuDau<string>([]), undefined);

  const patch: Nullable<Partial<NguoiDung>> = { ten: "Bình", email: null };
  check(
    "taoPatchNguoiDung đếm key khác undefined",
    taoPatchNguoiDung(patch),
    2,
  );

  const suKien: SuKienNguoiDung = "emailChanged";
  const khoaString: KhoaStringCuaNguoiDung = "email";
  check(
    "template literal type là giá trị runtime bình thường",
    suKien,
    "emailChanged",
  );
  check("conditional key type chỉ nhận key string", khoaString, "email");

  // Các dòng dưới đây phải báo lỗi nếu bỏ comment:
  // const saiEvent: SuKienNguoiDung = "passwordChanged";
  // const saiKey: KhoaStringCuaNguoiDung = "id";
  void suKien;
  void khoaString;

  summary();
}

chayKiemTra();

// ============================================================
// Bài 14: Advanced Generic, `infer` và Type-level Programming
// ------------------------------------------------------------
// 📖 Generic cho phép giữ quan hệ giữa các kiểu. Nhưng khi library
//   lớn dần, ta muốn TypeScript TỰ PHÂN TÍCH một kiểu để sinh kiểu
//   khác — đây là lúc conditional type + `infer` xuất hiện.
//
//   Ví dụ `ReturnType<typeof ham>` lấy kiểu return của hàm; `Awaited`
//   lấy kiểu sau khi Promise resolve. Nhiều utility type built-in
//   của TS được xây bằng chính cơ chế này.
//
//   Mapped type giống vòng lặp trên danh sách key: có thể đổi tất cả
//   field thành nullable, readonly hoặc chọn các key thỏa điều kiện.
//   Đây là nền tảng của API client, form schema và state typing.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// Conditional + infer: nếu T là Promise<X>, lấy X; nếu không giữ T
type GiaiPromise<T> = T extends Promise<infer Value> ? Value : T;
type A = GiaiPromise<Promise<string>>; // string
type B = GiaiPromise<number>; // number

// Mapped type lấy các key có value phù hợp
type KeysOfType<T, Wanted> = {
  [K in keyof T]-?: T[K] extends Wanted ? K : never;
}[keyof T];

interface HoSo {
  id: number;
  ten: string;
  email: string;
  tuoi: number;
  dangHoatDong: boolean;
}

type KhoaString = KeysOfType<HoSo, string>; // "ten" | "email"

// TODO 1: Viết generic `layGiaTri<T, K extends keyof T>(object: T, key: K): T[K]`
function layGiaTri<T, K extends keyof T>(object: T, key: K): T[K] {
  // TODO
  throw new Error("Chưa cài đặt");
}

// TODO 2: Viết type `Nullable<T>` biến mỗi thuộc tính thành T[K] | null
//   và `ReadonlyNullable<T>` vừa readonly vừa nullable.
type Nullable<T> = never;
type ReadonlyNullable<T> = never;

// TODO 3: Viết generic `layCacKhoaString<T>(object: T): KeysOfType<T, string>[]`
//   trả về các key runtime có giá trị là string.
function layCacKhoaString<T>(object: T): KeysOfType<T, string>[] {
  // TODO: Object.keys + typeof + cast đúng kiểu
  return [];
}

// TODO 4: Viết type `PhanTuMang<T>` dùng infer:
//   nếu T là mảng thì lấy kiểu phần tử, nếu không thì trả T.
type PhanTuMang<T> = never;

// TODO 5: Viết generic `flatten<T>(arrays: T[][]): T[]` làm phẳng mảng 2 chiều
//   bằng reduce/flat. TypeScript phải giữ đúng kiểu T.
function flatten<T>(arrays: T[][]): T[] {
  // TODO
  return [];
}

// TODO 6: Viết generic `mapValues<T, R>(object: T, transform: (value: T[keyof T]) => R): Record<keyof T, R>`
//   biến đổi value của mọi key, giữ nguyên key.
function mapValues<T extends Record<string, unknown>, R>(
  object: T,
  transform: (value: T[keyof T]) => R,
): Record<keyof T, R> {
  // TODO
  return {} as Record<keyof T, R>;
}

// TODO 7: Dùng `ReturnType` và `Awaited` tạo alias:
async function laySo(): Promise<number> {
  return 42;
}
type KieuTraVeLaySo = never; // phải là Promise<number>
type KieuSauAwaitLaySo = never; // phải là number

// TODO 8: Viết `pipe2<A, B, C>(value: A, first: (a:A)=>B, second:(b:B)=>C): C`
//   để compiler giữ quan hệ kiểu giữa 2 bước pipeline.
function pipe2<A, B, C>(
  value: A,
  first: (value: A) => B,
  second: (value: B) => C,
): C {
  // TODO
  return second(first(value));
}

async function chayKiemTra(): Promise<void> {
  console.log("📚 BÀI 14: ADVANCED GENERIC VÀ INFER\n");

  const hoSo: HoSo = {
    id: 1,
    ten: "An",
    email: "an@example.com",
    tuoi: 20,
    dangHoatDong: true,
  };
  check("layGiaTri suy ra string", layGiaTri(hoSo, "ten"), "An");
  check("layGiaTri suy ra number", layGiaTri(hoSo, "tuoi"), 20);

  const nullable: Nullable<HoSo> = {
    id: null,
    ten: "An",
    email: null,
    tuoi: 20,
    dangHoatDong: null,
  };
  check("Nullable cho phép null", nullable.email, null);
  const readonlyNullable: ReadonlyNullable<HoSo> = {
    id: 1,
    ten: null,
    email: "a@x.com",
    tuoi: null,
    dangHoatDong: true,
  };
  check("ReadonlyNullable giữ giá trị", readonlyNullable.ten, null);

  const keys = layCacKhoaString(hoSo);
  check("KeysOfType runtime lấy key string", keys.sort(), ["email", "ten"]);

  const numbers: PhanTuMang<number[]> = 42;
  const notArray: PhanTuMang<string> = "hello";
  check("PhanTuMang<number[]> là number", numbers, 42);
  check("PhanTuMang<string> giữ string", notArray, "hello");

  check(
    "flatten giữ kiểu và thứ tự",
    flatten([[1, 2], [3], [4, 5]]),
    [1, 2, 3, 4, 5],
  );

  const upper = mapValues({ ten: "an", ma: "x1" }, (value) =>
    value.toUpperCase(),
  );
  check("mapValues giữ key và map value", upper, { ten: "AN", ma: "X1" });

  const kieuPromise: KieuTraVeLaySo = laySo();
  const kieuSauAwait: KieuSauAwaitLaySo = await laySo();
  check("ReturnType là Promise<number>", await kieuPromise, 42);
  check("Awaited<ReturnType> là number", kieuSauAwait, 42);

  const ketQuaPipe = pipe2(
    "42",
    (value) => Number(value),
    (value) => value * 2,
  );
  check("pipe2 nối đúng kiểu", ketQuaPipe, 84);

  summary();
}

await chayKiemTra();

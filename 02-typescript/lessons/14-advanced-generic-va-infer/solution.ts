// ĐÁP ÁN — Bài 14: Advanced Generic, infer và Type-level Programming

import { check, summary } from "../../helpers/check.js";

type GiaiPromise<T> = T extends Promise<infer Value> ? Value : T;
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

type Nullable<T> = { [K in keyof T]: T[K] | null };
type ReadonlyNullable<T> = { readonly [K in keyof T]: T[K] | null };

function layGiaTri<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

function layCacKhoaString<T>(object: T): KeysOfType<T, string>[] {
  return (Object.keys(object as object) as Array<keyof T>).filter(
    (key) => typeof object[key] === "string",
  ) as KeysOfType<T, string>[];
}

type PhanTuMang<T> = T extends Array<infer Item> ? Item : T;
function flatten<T>(arrays: T[][]): T[] {
  return arrays.flat();
}

function mapValues<T extends Record<string, unknown>, R>(
  object: T,
  transform: (value: T[keyof T]) => R,
): Record<keyof T, R> {
  return Object.fromEntries(
    Object.entries(object).map(([key, value]) => [
      key,
      transform(value as T[keyof T]),
    ]),
  ) as Record<keyof T, R>;
}

async function laySo(): Promise<number> {
  return 42;
}
type KieuTraVeLaySo = ReturnType<typeof laySo>;
type KieuSauAwaitLaySo = Awaited<KieuTraVeLaySo>;

function pipe2<A, B, C>(
  value: A,
  first: (value: A) => B,
  second: (value: B) => C,
): C {
  return second(first(value));
}

async function chayKiemTra(): Promise<void> {
  console.log("📚 ĐÁP ÁN BÀI 14: ADVANCED GENERIC VÀ INFER\n");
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
  check(
    "pipe2 nối đúng kiểu",
    pipe2(
      "42",
      (value) => Number(value),
      (value) => value * 2,
    ),
    84,
  );
  summary();
}

await chayKiemTra();

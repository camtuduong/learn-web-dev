// ĐÁP ÁN — Bài 12: keyof, Indexed Access, Mapped và Conditional Types

import { check, summary } from "../../helpers/check.js";

interface CauHinh {
  host: string;
  port: number;
  debug: boolean;
}

type KhoaCauHinh = keyof CauHinh;
function layGiaTri<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

type CauHinhChiDoc = {
  [K in keyof CauHinh]?: Readonly<CauHinh[K]> | null;
};

type PhanTu<T> = T extends Array<infer Item> ? Item : T;
type LaChuoi<T> = T extends string ? true : false;

function layPhanTuDau<T>(values: T[]): PhanTu<T[]> | undefined {
  return values[0];
}

type KhoaNguoiDung = "id" | "ten" | "email";
type SuKienNguoiDung = `${KhoaNguoiDung}Changed`;

type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

interface NguoiDung {
  id: number;
  ten: string;
  email: string;
}

function taoPatchNguoiDung(patch: Nullable<Partial<NguoiDung>>): number {
  return Object.values(patch).filter((value) => value !== undefined).length;
}

type ChiLaString<T> = {
  [K in keyof T]: T[K] extends string ? K : never;
}[keyof T];
type KhoaStringCuaNguoiDung = ChiLaString<NguoiDung>;

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 12: KEYOF, MAPPED VÀ CONDITIONAL TYPES\n");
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
  void suKien;
  void khoaString;
  summary();
}

chayKiemTra();

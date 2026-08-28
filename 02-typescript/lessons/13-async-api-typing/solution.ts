// ĐÁP ÁN — Bài 13: Typing cho Async, API và Result Pattern

import { check, summary } from "../../helpers/check.js";

type ApiError = {
  code: "NETWORK" | "HTTP" | "PARSE";
  message: string;
  status?: number;
};
type Result<T, E = ApiError> = { ok: true; value: T } | { ok: false; error: E };
interface NguoiDung {
  id: number;
  ten: string;
}
interface ResponseGiaLap<T> {
  ok: boolean;
  status: number;
  json(): Promise<T>;
}
type Fetcher<T> = (url: string) => Promise<ResponseGiaLap<T>>;

async function goiApi<T>(url: string, fetcher: Fetcher<T>): Promise<Result<T>> {
  try {
    const response = await fetcher(url);
    if (!response.ok)
      return {
        ok: false,
        error: {
          code: "HTTP",
          message: `HTTP ${response.status}`,
          status: response.status,
        },
      };
    return { ok: true, value: await response.json() };
  } catch (error) {
    return {
      ok: false,
      error: {
        code: "NETWORK",
        message: error instanceof Error ? error.message : "Lỗi mạng",
      },
    };
  }
}

async function layNguoiDung(
  id: number,
  fetcher: Fetcher<NguoiDung>,
): Promise<Result<NguoiDung>> {
  return goiApi(`/users/${id}`, fetcher);
}

function mapResult<A, B>(
  result: Result<A>,
  transform: (value: A) => B,
): Result<B> {
  return result.ok ? { ok: true, value: transform(result.value) } : result;
}

function layTen(result: Result<NguoiDung>): string {
  return result.ok
    ? result.value.ten
    : `Lỗi [${result.error.code}]: ${result.error.message}`;
}

async function ketHopHai<A, B>(
  mot: Promise<Result<A>>,
  hai: Promise<Result<B>>,
): Promise<Result<[A, B]>> {
  const [resultA, resultB] = await Promise.all([mot, hai]);
  if (!resultA.ok) return resultA;
  if (!resultB.ok) return resultB;
  return { ok: true, value: [resultA.value, resultB.value] };
}

type KetQuaGoiNguoiDung = Awaited<ReturnType<typeof layNguoiDung>>;
function coPhaiHttpError(
  error: ApiError,
): error is ApiError & { status: number } {
  return error.code === "HTTP" && typeof error.status === "number";
}

async function chayKiemTra(): Promise<void> {
  console.log("📚 ĐÁP ÁN BÀI 13: ASYNC, API VÀ RESULT PATTERN\n");
  const fetchThanhCong: Fetcher<NguoiDung> = async (url) => ({
    ok: true,
    status: 200,
    json: async () => ({ id: Number(url.split("/").pop()), ten: "An" }),
  });
  const fetchHttpLoi: Fetcher<NguoiDung> = async () => ({
    ok: false,
    status: 404,
    json: async () => ({ id: 0, ten: "" }),
  });
  const fetchNetworkLoi: Fetcher<NguoiDung> = async () => {
    throw new Error("Mất kết nối");
  };

  const thanhCong = await layNguoiDung(7, fetchThanhCong);
  check("goiApi success có ok=true", thanhCong.ok, true);
  check(
    "goiApi success có value.ten",
    thanhCong.ok ? thanhCong.value.ten : "",
    "An",
  );
  check("layTen success", layTen(thanhCong), "An");
  const httpLoi = await layNguoiDung(99, fetchHttpLoi);
  check("HTTP error có ok=false", httpLoi.ok, false);
  check(
    "HTTP error có code HTTP",
    !httpLoi.ok ? httpLoi.error.code : "",
    "HTTP",
  );
  check(
    "HTTP error có status 404",
    !httpLoi.ok && coPhaiHttpError(httpLoi.error) ? httpLoi.error.status : 0,
    404,
  );
  check("layTen format lỗi", layTen(httpLoi), "Lỗi [HTTP]: HTTP 404");
  const networkLoi = await layNguoiDung(1, fetchNetworkLoi);
  check(
    "network error có code NETWORK",
    !networkLoi.ok ? networkLoi.error.code : "",
    "NETWORK",
  );
  const tenResult = mapResult(thanhCong, (user) => user.ten.toUpperCase());
  check(
    "mapResult biến đổi success value",
    tenResult.ok ? tenResult.value : "",
    "AN",
  );
  const errorResult = mapResult(httpLoi, (user) => user.ten);
  check(
    "mapResult giữ error",
    !errorResult.ok ? errorResult.error.status : 0,
    404,
  );
  const caHai = await ketHopHai(
    Promise.resolve(thanhCong),
    Promise.resolve({ ok: true, value: 42 } as Result<number>),
  );
  check("ketHopHai tạo tuple", caHai.ok ? caHai.value : [], [
    thanhCong.ok ? thanhCong.value : {},
    42,
  ]);
  const coLoi = await ketHopHai(
    Promise.resolve(httpLoi),
    Promise.resolve(thanhCong),
  );
  check(
    "ketHopHai giữ lỗi đầu tiên",
    !coLoi.ok ? coLoi.error.code : "",
    "HTTP",
  );
  const typeAliasCheck: KetQuaGoiNguoiDung = thanhCong;
  void typeAliasCheck;
  summary();
}

await chayKiemTra();

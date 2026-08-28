// ============================================================
// Bài 13: Typing cho Async, API và Result Pattern
// ------------------------------------------------------------
// 📖 Generic thường chỉ giúp compiler biết kiểu. Ở boundary API,
//   ta còn cần biểu diễn trạng thái bất đồng bộ và lỗi một cách rõ
//   ràng. `Promise<T>` nói "sau này sẽ có T", nhưng không nói API
//   có thể thất bại thế nào. Result<T, E> buộc caller phải xử lý
//   cả success và error, thay vì quên catch.
//
//   Bài này cũng dùng `Awaited`, `ReturnType`, generic fetcher và
//   discriminated union — các pattern hữu ích khi viết API client.
// ============================================================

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

// TODO 1: Viết `goiApi<T>(url, fetcher): Promise<Result<T>>`:
//   - await fetcher(url), nếu response.ok=false -> {ok:false,error:{code:"HTTP",message:`HTTP ${status}`,status}}
//   - nếu ok -> await response.json() và trả {ok:true,value}
//   - catch -> {ok:false,error:{code:"NETWORK",message:...}}
async function goiApi<T>(url: string, fetcher: Fetcher<T>): Promise<Result<T>> {
  // TODO
  return { ok: false, error: { code: "NETWORK", message: "Chưa cài đặt" } };
}

// TODO 2: Viết `layNguoiDung(id, fetcher): Promise<Result<NguoiDung>>`
//   gọi goiApi(`/users/${id}`, fetcher), giữ nguyên Result.
async function layNguoiDung(
  id: number,
  fetcher: Fetcher<NguoiDung>,
): Promise<Result<NguoiDung>> {
  // TODO
  return {
    ok: false,
    error: { code: "NETWORK", message: `Chưa cài đặt ${id}` },
  };
}

// TODO 3: Viết `mapResult<A,B>(result: Result<A>, transform: (value:A)=>B): Result<B>`
//   nếu success thì transform value; nếu fail giữ nguyên error.
function mapResult<A, B>(
  result: Result<A>,
  transform: (value: A) => B,
): Result<B> {
  // TODO
  return result as unknown as Result<B>;
}

// TODO 4: Viết `layTen(result: Result<NguoiDung>): string` dùng narrowing:
//   success -> tên; fail -> `Lỗi [${code}]: ${message}`
function layTen(result: Result<NguoiDung>): string {
  // TODO
  return "";
}

// TODO 5: Viết `ketHopHai<A,B>(mot: Promise<Result<A>>, hai: Promise<Result<B>>): Promise<Result<[A,B]>>`
//   chạy song song bằng Promise.all; nếu một fail trả lỗi đầu tiên theo thứ tự mot/hai,
//   nếu cả hai success trả tuple [valueA,valueB].
async function ketHopHai<A, B>(
  mot: Promise<Result<A>>,
  hai: Promise<Result<B>>,
): Promise<Result<[A, B]>> {
  // TODO
  return { ok: false, error: { code: "NETWORK", message: "Chưa cài đặt" } };
}

// TODO 6: Tạo type `KetQuaGoiNguoiDung = Awaited<ReturnType<typeof layNguoiDung>>`
//   và viết `coPhaiHttpError(error: ApiError): error is ApiError & {status:number}`
//   trả true khi code === "HTTP" và status là number.
type KetQuaGoiNguoiDung = never;
function coPhaiHttpError(
  error: ApiError,
): error is ApiError & { status: number } {
  // TODO
  return false;
}

async function chayKiemTra(): Promise<void> {
  console.log("📚 BÀI 13: ASYNC, API VÀ RESULT PATTERN\n");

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

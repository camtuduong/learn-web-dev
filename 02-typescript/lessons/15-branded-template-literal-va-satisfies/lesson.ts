// ============================================================
// Bài 15: Branded Types, Template Literal Types và `satisfies`
// ------------------------------------------------------------
// 📖 Có những bug mà primitive type không ngăn được:
//   `type UserId = string` và `type OrderId = string` cho phép
//   truyền nhầm orderId vào hàm cần userId vì cả hai đều là string.
//   Branded type tạo một "nhãn" compile-time để 2 string không còn
//   tráo đổi được.
//
//   `as const` giữ literal value và readonly; `satisfies` kiểm tra
//   object có đúng shape nhưng vẫn giữ kiểu cụ thể nhất của object.
//   Template literal type sinh ra các chuỗi hợp lệ từ những mảnh
//   nhỏ, rất hữu ích cho route name, event name và CSS token.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// Branded type: runtime vẫn là string, compile-time có brand riêng
type Brand<Value, Name extends string> = Value & { readonly __brand: Name };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function taoUserId(raw: string): UserId {
  // TODO 1: validate raw không rỗng, rồi return raw as UserId
  throw new Error("Chưa cài đặt");
}

function taoOrderId(raw: string): OrderId {
  // TODO 2: validate raw bắt đầu bằng "order_", rồi return raw as OrderId
  throw new Error("Chưa cài đặt");
}

function layHoSo(userId: UserId): string {
  return `profile:${userId}`;
}

// Template literal type
type Resource = "users" | "orders" | "messages";
type Action = "read" | "create" | "update" | "delete";
type Permission = `${Action}:${Resource}`;

// TODO 3: Tạo `permissions` bằng `satisfies Record<Permission, boolean>`.
//   Phải có đủ 12 permission và tất cả giá trị là boolean.
const permissions = {
  // TODO: điền đủ các key read/create/update/delete cho users/orders/messages
} satisfies Record<Permission, boolean>;

// `satisfies` vẫn giữ key cụ thể, nên typo bị bắt và autocomplete tốt.

// TODO 4: Định nghĩa type `HttpMethod = "GET" | "POST" | "PUT" | "DELETE"`
//   và object `endpointConfig` satisfies Record<HttpMethod, { retry: number }>`
type HttpMethod = never;
const endpointConfig = {} as Record<HttpMethod, { retry: number }>;

// TODO 5: Viết `parsePort(value: string | number): number`:
//   chuyển string/number thành số nguyên; throw Error nếu không phải số 1..65535.
function parsePort(value: string | number): number {
  // TODO
  return 0;
}

// TODO 6: Viết type `RouteName = `/${Resource}/${"list" | "detail"}``
//   và hàm `taoRoute(resource: Resource, kind: "list" | "detail"): RouteName`
type RouteName = never;
function taoRoute(resource: Resource, kind: "list" | "detail"): RouteName {
  // TODO
  return `/${resource}/${kind}` as RouteName;
}

// TODO 7: Viết `taoReadonlyConfig()` trả về object dùng `as const`:
//   { host: "localhost", port: 3000, environment: "development" }
//   Type của environment phải là literal "development", không phải string.
function taoReadonlyConfig() {
  // TODO
  return { host: "", port: 0, environment: "" } as const;
}

// TODO 8: Viết `anToanKhiDungId(userId: UserId, orderId: OrderId): string`
//   trả về `${userId}|${orderId}`. Việc khai báo brand ngăn truyền nhầm 2 loại ID.
function anToanKhiDungId(userId: UserId, orderId: OrderId): string {
  // TODO
  return `${userId}|${orderId}`;
}

function chayKiemTra(): void {
  console.log("📚 BÀI 15: BRANDED, TEMPLATE LITERAL VÀ SATISFIES\n");

  const userId = taoUserId("user_123");
  const orderId = taoOrderId("order_456");
  check("taoUserId giữ giá trị runtime", userId, "user_123");
  check("taoOrderId giữ giá trị runtime", orderId, "order_456");
  check("layHoSo nhận đúng UserId brand", layHoSo(userId), "profile:user_123");
  check(
    "anToanKhiDungId phân biệt hai brand",
    anToanKhiDungId(userId, orderId),
    "user_123|order_456",
  );

  let userLoi = false;
  try {
    taoUserId("");
  } catch (loi) {
    userLoi = loi instanceof Error;
  }
  check("taoUserId từ chối chuỗi rỗng", userLoi, true);
  let orderLoi = false;
  try {
    taoOrderId("wrong");
  } catch (loi) {
    orderLoi = loi instanceof Error;
  }
  check("taoOrderId kiểm tra prefix", orderLoi, true);

  check("satisfies giữ permission runtime", permissions["read:users"], true);
  check(
    "satisfies kiểm soát đủ permission",
    Object.keys(permissions).length,
    12,
  );

  check("parsePort nhận string", parsePort("3000"), 3000);
  check("parsePort nhận number", parsePort(8080), 8080);
  let portLoi = false;
  try {
    parsePort("99999");
  } catch (loi) {
    portLoi = loi instanceof Error;
  }
  check("parsePort từ chối port ngoài range", portLoi, true);

  check(
    "template literal route list",
    taoRoute("users", "list"),
    "/users/list",
  );
  check(
    "template literal route detail",
    taoRoute("orders", "detail"),
    "/orders/detail",
  );
  const config = taoReadonlyConfig();
  check("as const giữ config", config, {
    host: "localhost",
    port: 3000,
    environment: "development",
  });

  summary();
}

chayKiemTra();

// ĐÁP ÁN — Bài 15: Branded Types, Template Literal Types và satisfies

import { check, summary } from "../../helpers/check.js";

type Brand<Value, Name extends string> = Value & { readonly __brand: Name };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function taoUserId(raw: string): UserId {
  if (!raw.trim()) throw new Error("UserId không được rỗng");
  return raw as UserId;
}
function taoOrderId(raw: string): OrderId {
  if (!raw.startsWith("order_"))
    throw new Error("OrderId phải bắt đầu bằng order_");
  return raw as OrderId;
}
function layHoSo(userId: UserId): string {
  return `profile:${userId}`;
}

type Resource = "users" | "orders" | "messages";
type Action = "read" | "create" | "update" | "delete";
type Permission = `${Action}:${Resource}`;
const permissions = {
  "read:users": true,
  "read:orders": true,
  "read:messages": true,
  "create:users": true,
  "create:orders": true,
  "create:messages": false,
  "update:users": true,
  "update:orders": true,
  "update:messages": true,
  "delete:users": false,
  "delete:orders": false,
  "delete:messages": false,
} satisfies Record<Permission, boolean>;

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
const endpointConfig = {
  GET: { retry: 2 },
  POST: { retry: 0 },
  PUT: { retry: 1 },
  DELETE: { retry: 0 },
} satisfies Record<HttpMethod, { retry: number }>;

function parsePort(value: string | number): number {
  const port = typeof value === "string" ? Number(value) : value;
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw new Error("Port phải nằm trong 1..65535");
  return port;
}

type RouteName = `/${Resource}/${"list" | "detail"}`;
function taoRoute(resource: Resource, kind: "list" | "detail"): RouteName {
  return `/${resource}/${kind}`;
}
function taoReadonlyConfig() {
  return { host: "localhost", port: 3000, environment: "development" } as const;
}
function anToanKhiDungId(userId: UserId, orderId: OrderId): string {
  return `${userId}|${orderId}`;
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 15: BRANDED, TEMPLATE LITERAL VÀ SATISFIES\n");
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
  void endpointConfig;
  summary();
}

chayKiemTra();

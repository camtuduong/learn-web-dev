// ============================================================
// Bài 16: Typed Event Bus và Generic Repository
// ------------------------------------------------------------
// 📖 Khi hệ thống lớn, string event tự do và repository trả `any`
//   tạo ra lỗi rất khó tìm. Typed event map biến tên event thành
//   contract: event `user.created` bắt buộc payload đúng shape User;
//   IDE sẽ gợi ý và báo lỗi ngay nếu listener/emit sai.
//
//   Generic repository là abstraction cho CRUD. Ta viết logic một
//   lần cho mọi entity có id, nhưng vẫn giữ kiểu cụ thể của User,
//   Message, Product... Đây là bước nối trực tiếp sang backend
//   Node.js và store React.
// ============================================================

import { check, summary } from "../../helpers/check.js";

interface User {
  id: string;
  ten: string;
  email: string;
}
interface Message {
  id: string;
  conversationId: string;
  content: string;
}

type ChatEvents = {
  "user.created": User;
  "user.deleted": { id: string; reason: string };
  "message.sent": Message;
};

class EventBus<Events extends Record<string, unknown>> {
  private listeners: Partial<{
    [K in keyof Events]: Array<(payload: Events[K]) => void>;
  }> = {};

  on<K extends keyof Events>(
    event: K,
    listener: (payload: Events[K]) => void,
  ): () => void {
    // TODO 1: thêm listener vào this.listeners[event], trả hàm unsubscribe
    return () => undefined;
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    // TODO 2: gọi tất cả listener của event với payload
  }
}

interface CoId {
  id: string;
}

class InMemoryRepository<T extends CoId> {
  private records: T[] = [];

  // TODO 3: create(record: T): T — push bản sao vào records, return bản sao
  create(record: T): T {
    return record;
  }

  // TODO 4: findById(id: T["id"]): T | undefined
  findById(_id: T["id"]): T | undefined {
    return undefined;
  }

  // TODO 5: findAll(predicate?: (record: T) => boolean): T[]
  //   trả bản sao các record; nếu có predicate thì lọc trước
  findAll(_predicate?: (record: T) => boolean): T[] {
    return [];
  }

  // TODO 6: update(id: T["id"], patch: Partial<Omit<T, "id">>): T | undefined
  //   tạo object mới, không sửa record cũ, return bản ghi mới
  update(_id: T["id"], _patch: Partial<Omit<T, "id">>): T | undefined {
    return undefined;
  }

  // TODO 7: delete(id: T["id"]): boolean
  delete(_id: T["id"]): boolean {
    return false;
  }
}

// TODO 8: Viết `taoAuditedRepository<T extends CoId>(repo, bus, eventName)`
//   trả về object có create/update/delete, gọi repository tương ứng và emit event
//   sau thao tác thành công. Giữ type eventName/payload an toàn.
function taoAuditedRepository<
  T extends CoId,
  Events extends Record<string, unknown>,
  K extends keyof Events,
>(repo: InMemoryRepository<T>, bus: EventBus<Events>, eventName: K) {
  // TODO: triển khai tối thiểu create(record), update(id,patch), delete(id)
  return { repo, bus, eventName };
}

function chayKiemTra(): void {
  console.log("📚 BÀI 16: TYPED EVENT BUS VÀ GENERIC REPOSITORY\n");

  const bus = new EventBus<ChatEvents>();
  let userEvent: User | undefined;
  const unsubscribe = bus.on("user.created", (user) => {
    userEvent = user;
  });
  bus.emit("user.created", { id: "u1", ten: "An", email: "an@example.com" });
  check("EventBus emit payload đúng type", userEvent?.ten, "An");
  unsubscribe();
  bus.emit("user.created", { id: "u2", ten: "Bình", email: "b@example.com" });
  check("unsubscribe huỷ listener", userEvent?.id, "u1");

  const users = new InMemoryRepository<User>();
  check(
    "repository create trả record",
    users.create({ id: "u1", ten: "An", email: "a@x.com" }),
    { id: "u1", ten: "An", email: "a@x.com" },
  );
  users.create({ id: "u2", ten: "Bình", email: "b@x.com" });
  check("repository findById", users.findById("u2")?.ten, "Bình");
  check("repository findAll có 2 record", users.findAll().length, 2);
  check(
    "repository findAll predicate",
    users.findAll((user) => user.ten === "An").length,
    1,
  );
  const updated = users.update("u1", { ten: "An mới" });
  check("repository update patch", updated?.ten, "An mới");
  check(
    "repository update không sửa input cũ",
    users.findById("u1")?.email,
    "a@x.com",
  );
  check("repository delete thành công", users.delete("u2"), true);
  check("repository delete id không có", users.delete("missing"), false);

  const messageRepo = new InMemoryRepository<Message>();
  const audited = taoAuditedRepository(messageRepo, bus, "message.sent");
  void audited;
  // TODO 9: Bổ sung event message.sent và test audited repository trong phần nâng cao.

  summary();
}

chayKiemTra();

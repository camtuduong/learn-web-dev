// ĐÁP ÁN — Bài 16: Typed Event Bus và Generic Repository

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
    const eventListeners = (this.listeners[event] ??= [] as Array<
      (payload: Events[K]) => void
    >);
    eventListeners.push(listener);
    return () => {
      const index = eventListeners.indexOf(listener);
      if (index >= 0) eventListeners.splice(index, 1);
    };
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    this.listeners[event]?.forEach((listener) => listener(payload));
  }
}

interface CoId {
  id: string;
}
class InMemoryRepository<T extends CoId> {
  private records: T[] = [];

  create(record: T): T {
    const copy = structuredClone(record);
    this.records.push(copy);
    return structuredClone(copy);
  }

  findById(id: T["id"]): T | undefined {
    const record = this.records.find((item) => item.id === id);
    return record ? structuredClone(record) : undefined;
  }

  findAll(predicate?: (record: T) => boolean): T[] {
    const records = predicate ? this.records.filter(predicate) : this.records;
    return structuredClone(records);
  }

  update(id: T["id"], patch: Partial<Omit<T, "id">>): T | undefined {
    const index = this.records.findIndex((item) => item.id === id);
    if (index < 0) return undefined;
    this.records[index] = { ...this.records[index], ...patch };
    return structuredClone(this.records[index]);
  }

  delete(id: T["id"]): boolean {
    const before = this.records.length;
    this.records = this.records.filter((item) => item.id !== id);
    return this.records.length < before;
  }
}

function taoAuditedRepository<
  T extends CoId,
  Events extends Record<string, unknown>,
  K extends keyof Events,
>(repo: InMemoryRepository<T>, bus: EventBus<Events>, eventName: K) {
  return {
    create(record: T): T {
      const created = repo.create(record);
      bus.emit(eventName, created as Events[K]);
      return created;
    },
    update(id: T["id"], patch: Partial<Omit<T, "id">>): T | undefined {
      const updated = repo.update(id, patch);
      if (updated) bus.emit(eventName, updated as Events[K]);
      return updated;
    },
    delete(id: T["id"]): boolean {
      const deleted = repo.delete(id);
      if (deleted) bus.emit(eventName, { id } as Events[K]);
      return deleted;
    },
  };
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 16: TYPED EVENT BUS VÀ GENERIC REPOSITORY\n");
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
  let messageEvent: Message | undefined;
  bus.on("message.sent", (message) => {
    messageEvent = message;
  });
  const audited = taoAuditedRepository(messageRepo, bus, "message.sent");
  const sent = audited.create({
    id: "m1",
    conversationId: "c1",
    content: "Hello",
  });
  check("audited repository create", sent.content, "Hello");
  check("audited repository emit event", messageEvent?.id, "m1");
  const updatedMessage = audited.update("m1", { content: "Hi" });
  check("audited repository update", updatedMessage?.content, "Hi");
  check("audited repository delete", audited.delete("m1"), true);
  check("audited repository delete missing", audited.delete("missing"), false);

  summary();
}

chayKiemTra();

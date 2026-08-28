// ĐÁP ÁN — Bài 17: Capstone — Typed Chat Domain

import { check, summary } from "../../helpers/check.js";

type Brand<Value, Name extends string> = Value & { readonly __brand: Name };
type ConversationId = Brand<string, "ConversationId">;
function taoConversationId(raw: string): ConversationId {
  if (!raw.startsWith("conv_")) throw new Error("ConversationId không hợp lệ");
  return raw as ConversationId;
}

interface Message {
  id: string;
  conversationId: ConversationId;
  sender: string;
  content: string;
  sentAt: string;
}
type ChatState =
  | { status: "idle" }
  | { status: "loading"; requestId: string }
  | {
      status: "ready";
      messages: Message[];
      selectedConversation: ConversationId | null;
    }
  | { status: "error"; message: string; retryable: boolean };
type ChatAction =
  | { type: "LOAD_STARTED"; requestId: string }
  | {
      type: "LOAD_SUCCEEDED";
      messages: Message[];
      conversationId: ConversationId;
    }
  | { type: "LOAD_FAILED"; message: string; retryable: boolean }
  | { type: "MESSAGE_ADDED"; message: Message }
  | { type: "MESSAGE_REMOVED"; messageId: string };
function assertNever(value: never): never {
  throw new Error(`Action chưa xử lý: ${String(value)}`);
}

function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case "LOAD_STARTED":
      return { status: "loading", requestId: action.requestId };
    case "LOAD_SUCCEEDED":
      return {
        status: "ready",
        messages: [...action.messages],
        selectedConversation: action.conversationId,
      };
    case "LOAD_FAILED":
      return {
        status: "error",
        message: action.message,
        retryable: action.retryable,
      };
    case "MESSAGE_ADDED":
      return state.status === "ready"
        ? { ...state, messages: [...state.messages, action.message] }
        : state;
    case "MESSAGE_REMOVED":
      return state.status === "ready"
        ? {
            ...state,
            messages: state.messages.filter(
              (message) => message.id !== action.messageId,
            ),
          }
        : state;
    default:
      return assertNever(action);
  }
}

type ApiError = { code: "NETWORK" | "HTTP"; message: string; status?: number };
type Result<T> = { ok: true; value: T } | { ok: false; error: ApiError };
function selectMessages(state: ChatState): Message[] {
  return state.status === "ready" ? state.messages : [];
}
function selectUnreadCount(messages: Message[], readIds: Set<string>): number {
  return messages.filter((message) => !readIds.has(message.id)).length;
}
function taoMessage(
  conversationId: ConversationId,
  sender: string,
  content: string,
): Result<Message> {
  if (!content.trim())
    return {
      ok: false,
      error: { code: "HTTP", message: "Nội dung rỗng", status: 400 },
    };
  return {
    ok: true,
    value: {
      id: `m_${Date.now()}`,
      conversationId,
      sender,
      content: content.trim(),
      sentAt: new Date().toISOString(),
    },
  };
}
function updateIfReady<T>(
  state: ChatState,
  selector: (ready: Extract<ChatState, { status: "ready" }>) => T,
  fallback: T,
): T {
  return state.status === "ready" ? selector(state) : fallback;
}
function renderStatus(state: ChatState): string {
  switch (state.status) {
    case "idle":
      return "Chưa bắt đầu";
    case "loading":
      return "Đang tải";
    case "ready":
      return `${state.messages.length} tin nhắn`;
    case "error":
      return `Lỗi: ${state.message}`;
    default:
      return assertNever(state);
  }
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 17: CAPSTONE — TYPED CHAT DOMAIN\n");
  const conversationId = taoConversationId("conv_1");
  check("ConversationId được brand runtime", conversationId, "conv_1");
  let idLoi = false;
  try {
    taoConversationId("wrong");
  } catch (loi) {
    idLoi = loi instanceof Error;
  }
  check("ConversationId validate prefix", idLoi, true);
  const banDau: ChatState = { status: "idle" };
  const loading = chatReducer(banDau, {
    type: "LOAD_STARTED",
    requestId: "req1",
  });
  check("reducer LOAD_STARTED", loading.status, "loading");
  const message: Message = {
    id: "m1",
    conversationId,
    sender: "An",
    content: "Hello",
    sentAt: "2026-01-01",
  };
  const ready = chatReducer(loading, {
    type: "LOAD_SUCCEEDED",
    messages: [message],
    conversationId,
  });
  check("reducer LOAD_SUCCEEDED", ready.status, "ready");
  check("reducer ready có message", selectMessages(ready).length, 1);
  const added: Message = { ...message, id: "m2", content: "Hi" };
  const readyAfterAdd = chatReducer(ready, {
    type: "MESSAGE_ADDED",
    message: added,
  });
  check(
    "reducer MESSAGE_ADDED immutable",
    selectMessages(readyAfterAdd).length,
    2,
  );
  check("reducer không sửa state cũ", selectMessages(ready).length, 1);
  const afterRemove = chatReducer(readyAfterAdd, {
    type: "MESSAGE_REMOVED",
    messageId: "m1",
  });
  check("reducer MESSAGE_REMOVED", selectMessages(afterRemove)[0]?.id, "m2");
  const error = chatReducer(loading, {
    type: "LOAD_FAILED",
    message: "Timeout",
    retryable: true,
  });
  check("reducer LOAD_FAILED", renderStatus(error), "Lỗi: Timeout");
  check("selectMessages idle là []", selectMessages(banDau), []);
  check(
    "selectUnreadCount",
    selectUnreadCount([message, added], new Set(["m1"])),
    1,
  );
  check("renderStatus loading", renderStatus(loading), "Đang tải");
  check("renderStatus ready", renderStatus(ready), "1 tin nhắn");
  const taoHopLe = taoMessage(conversationId, "An", "Hello");
  check("taoMessage success", taoHopLe.ok, true);
  check(
    "taoMessage success content",
    taoHopLe.ok ? taoHopLe.value.content : "",
    "Hello",
  );
  const taoRong = taoMessage(conversationId, "An", "   ");
  check(
    "taoMessage rỗng trả error",
    !taoRong.ok ? taoRong.error.status : 0,
    400,
  );
  check(
    "updateIfReady ready",
    updateIfReady(ready, (state) => state.messages.length, -1),
    1,
  );
  check(
    "updateIfReady non-ready fallback",
    updateIfReady(loading, (state) => state.messages.length, -1),
    -1,
  );
  const typeResult: Result<Message[]> = { ok: true, value: [message] };
  check(
    "Result success contract",
    typeResult.ok ? typeResult.value.length : 0,
    1,
  );
  summary();
}

chayKiemTra();

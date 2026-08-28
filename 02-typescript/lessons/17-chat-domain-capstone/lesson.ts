// ============================================================
// Bài 17: Capstone — Typed Chat Domain
// ------------------------------------------------------------
// 📖 Bài cuối không nhằm dạy thêm một keyword mới; nó kiểm tra
//   khả năng thiết kế contract có thể mở rộng. Ta mô hình hoá một
//   phần chat app:
//   - discriminated union cho trạng thái tải dữ liệu;
//   - action union cho reducer, exhaustive switch;
//   - Result<T,E> cho API boundary;
//   - branded ConversationId để không truyền nhầm string;
//   - generic selector và immutable state update.
//
//   Đây là tư duy cần có khi bước vào React/Node.js production:
//   type phải phản ánh các trạng thái hợp lệ, không che giấu trạng
//   thái bằng `any` hoặc hàng loạt assertion.
// ============================================================

import { check, summary } from "../../helpers/check.js";

type Brand<Value, Name extends string> = Value & { readonly __brand: Name };
type ConversationId = Brand<string, "ConversationId">;

function taoConversationId(raw: string): ConversationId {
  // TODO 1: validate raw bắt đầu bằng "conv_", rồi brand
  throw new Error("Chưa cài đặt");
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

// TODO 2: Viết `chatReducer(state: ChatState, action: ChatAction): ChatState`:
//   - LOAD_STARTED -> loading
//   - LOAD_SUCCEEDED -> ready với messages và selectedConversation
//   - LOAD_FAILED -> error
//   - MESSAGE_ADDED: chỉ thêm khi state ready, ngược lại giữ state
//   - MESSAGE_REMOVED: chỉ filter khi ready
//   - default -> assertNever(action)
function chatReducer(state: ChatState, action: ChatAction): ChatState {
  // TODO
  return state;
}

type ApiError = { code: "NETWORK" | "HTTP"; message: string; status?: number };
type Result<T> = { ok: true; value: T } | { ok: false; error: ApiError };

// TODO 3: Viết `selectMessages(state: ChatState): Message[]`:
//   ready -> messages; các trạng thái khác -> []
function selectMessages(state: ChatState): Message[] {
  // TODO
  return [];
}

// TODO 4: Viết `selectUnreadCount(messages: Message[], readIds: Set<string>): number`
//   đếm message id chưa có trong readIds.
function selectUnreadCount(messages: Message[], readIds: Set<string>): number {
  // TODO
  return 0;
}

// TODO 5: Viết `taoMessage(conversationId, sender, content): Result<Message>`:
//   content rỗng -> error {code:"HTTP", message:"Nội dung rỗng", status:400};
//   hợp lệ -> tạo message id và sentAt (có thể dùng Date.now()), ok=true.
function taoMessage(
  conversationId: ConversationId,
  sender: string,
  content: string,
): Result<Message> {
  // TODO
  return {
    ok: false,
    error: { code: "HTTP", message: "Chưa cài đặt", status: 500 },
  };
}

// TODO 6: Viết generic `updateIfReady<T>(state: ChatState, selector: (ready: Extract<ChatState,{status:"ready"}>)=>T, fallback:T): T`
//   nếu ready thì selector(state), ngược lại fallback.
function updateIfReady<T>(
  state: ChatState,
  selector: (ready: Extract<ChatState, { status: "ready" }>) => T,
  fallback: T,
): T {
  // TODO
  return fallback;
}

// TODO 7: Viết `renderStatus(state: ChatState): string` exhaustive:
//   idle="Chưa bắt đầu", loading="Đang tải", ready=`${messages.length} tin nhắn`,
//   error=`Lỗi: ${message}`.
function renderStatus(state: ChatState): string {
  // TODO
  return "";
}

function chayKiemTra(): void {
  console.log("📚 BÀI 17: CAPSTONE — TYPED CHAT DOMAIN\n");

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

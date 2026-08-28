// ============================================================
// Bài 20: Capstone — Chat Dashboard với React + TypeScript
// ------------------------------------------------------------
// 📖 Bài cuối là bài thiết kế một feature có nhiều lớp:
//   domain types -> reducer -> context -> custom hook -> UI.
//   Đây là phiên bản nhỏ của fastchat-frontend:
//   - useReducer giữ transition rõ ràng;
//   - Context cung cấp state/dispatch cho cây chat;
//   - effect lưu draft vào localStorage;
//   - component chỉ dispatch action, không sửa state trực tiếp;
//   - selector derive unread count thay vì lưu dữ liệu trùng.
//
//   Thử nghĩ như kỹ sư: state nào là source of truth? action nào
//   hợp lệ? khi component unmount thì effect cleanup ra sao? Nếu
//   API thật được thêm vào, boundary Result<T,E> của TypeScript bài
//   13 sẽ đặt ở đâu?
// ============================================================

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { KiemTra } from "../../KiemTra.js";

interface Message {
  id: number;
  conversationId: number;
  sender: "me" | "other";
  content: string;
  read: boolean;
}
interface Conversation {
  id: number;
  title: string;
}
interface ChatState {
  conversations: Conversation[];
  selectedId: number;
  messages: Message[];
  draft: string;
}

type ChatAction =
  | { type: "conversation_selected"; id: number }
  | { type: "draft_changed"; value: string }
  | { type: "message_sent" }
  | { type: "message_read"; id: number }
  | { type: "messages_loaded"; messages: Message[] };

const initialState: ChatState = {
  conversations: [
    { id: 1, title: "Nhóm học React" },
    { id: 2, title: "Dự án FastChat" },
  ],
  selectedId: 1,
  messages: [
    {
      id: 1,
      conversationId: 1,
      sender: "other",
      content: "Bạn học đến bài nào rồi?",
      read: false,
    },
    {
      id: 2,
      conversationId: 1,
      sender: "me",
      content: "Mình đang làm capstone.",
      read: true,
    },
  ],
  draft: "",
};

void useEffect;
void useMemo;
void useReducer;
void chatReducer;

// TODO 1: Hoàn thiện reducer thuần:
//   conversation_selected -> đổi selectedId
//   draft_changed -> đổi draft
//   message_sent -> nếu draft trim không rỗng, thêm Message mới sender me/read true
//                  và reset draft; nếu rỗng giữ state
//   message_read -> map message id thành read=true
//   messages_loaded -> thay messages bằng bản sao
function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case "conversation_selected":
      // TODO
      return state;
    case "draft_changed":
      // TODO
      return state;
    case "message_sent":
      // TODO
      return state;
    case "message_read":
      // TODO
      return state;
    case "messages_loaded":
      // TODO
      return state;
    default:
      return state;
  }
}

type ChatContextValue = {
  state: ChatState;
  dispatch: React.Dispatch<ChatAction>;
  unreadCount: number;
};
const ChatContext = createContext<ChatContextValue | null>(null);

// TODO 2: Viết ChatProvider dùng useReducer(chatReducer, initialState), derive
//   unreadCount bằng useMemo từ messages chưa read, và cung cấp value qua Context.
function ChatProvider({ children }: { children: ReactNode }) {
  // TODO: const [state, dispatch] = useReducer(...)
  const state = initialState;
  const dispatch = (_action: ChatAction) => undefined;
  const unreadCount = 0;
  return (
    <ChatContext.Provider value={{ state, dispatch, unreadCount }}>
      {children}
    </ChatContext.Provider>
  );
}

// TODO 3: Viết custom hook `useChat()` đọc ChatContext; nếu ngoài Provider thì throw
//   Error("useChat phải nằm trong ChatProvider").
function useChat(): ChatContextValue {
  const context = useContext(ChatContext);
  // TODO: nếu không có context, throw Error("useChat phải nằm trong ChatProvider")
  if (!context)
    return { state: initialState, dispatch: () => undefined, unreadCount: 0 };
  return context;
}

function Sidebar() {
  const { state, dispatch } = useChat();
  return (
    <aside style={{ borderRight: "1px solid #e4e7eb", paddingRight: 12 }}>
      <h3>Cuộc trò chuyện</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {state.conversations.map((conversation) => (
          <li key={conversation.id}>
            <button
              className="btn outline"
              style={{ width: "100%", marginBottom: 6 }}
              onClick={() =>
                dispatch({ type: "conversation_selected", id: conversation.id })
              }
            >
              {conversation.title}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function MessageList() {
  const { state, dispatch } = useChat();
  const messages = state.messages.filter(
    (message) => message.conversationId === state.selectedId,
  );
  return (
    <div style={{ minHeight: 180 }}>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {messages.map((message) => (
          <li
            key={message.id}
            style={{
              textAlign: message.sender === "me" ? "right" : "left",
              margin: "8px 0",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "7px 10px",
                borderRadius: 8,
                background: message.sender === "me" ? "#dbeafe" : "#f1f5f9",
              }}
              onClick={() => dispatch({ type: "message_read", id: message.id })}
            >
              {message.content}
              {!message.read && (
                <small style={{ display: "block", color: "#dc2626" }}>
                  Chưa đọc
                </small>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Composer() {
  const { state, dispatch } = useChat();
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        dispatch({ type: "message_sent" });
      }}
      style={{ display: "flex", gap: 8 }}
    >
      <input
        value={state.draft}
        onChange={(event) =>
          dispatch({ type: "draft_changed", value: event.target.value })
        }
        placeholder="Viết tin nhắn..."
        style={{ flex: 1 }}
      />
      <button className="btn" type="submit">
        Gửi
      </button>
    </form>
  );
}

// TODO 4: Viết hook `usePersistDraft(draft)` lưu draft vào localStorage sau
//   mỗi thay đổi, và khôi phục draft ban đầu khi app mount. Trong capstone,
//   có thể tích hợp logic này vào Provider hoặc Composer.
function usePersistDraft(_draft: string): void {
  // TODO: useEffect + localStorage.setItem
}

function ChatScreen() {
  const { state, unreadCount } = useChat();
  usePersistDraft(state.draft);
  const conversation = state.conversations.find(
    (item) => item.id === state.selectedId,
  );
  return (
    <div style={{ flex: 1, paddingLeft: 16 }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>{conversation?.title}</h2>
        <span>{unreadCount} tin chưa đọc</span>
      </header>
      <MessageList />
      <Composer />
    </div>
  );
}

// TODO 5: Thêm một nút "Đánh dấu tất cả đã đọc" bằng action mới (tự mở rộng
//   ChatAction + reducer), và một filter chỉ hiện tin chưa đọc.

export function Bai20ChatDashboard() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const r = [
      {
        mota: "ChatProvider render sidebar",
        ok: !!document.querySelector("#chat-capstone aside"),
      },
      {
        mota: "ChatProvider render message list",
        ok: !!document.querySelector("#chat-capstone ul"),
      },
      {
        mota: "Composer có input + submit",
        ok:
          !!document.querySelector("#chat-capstone form input") &&
          !!document.querySelector("#chat-capstone form button"),
      },
      {
        mota: "unreadCount được derive và hiển thị",
        ok: document.body.textContent?.includes("tin chưa đọc") === true,
      },
    ];
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 20: Chat Dashboard Capstone</h1>
      <p className="ly-thuyet">
        Đây là feature-level architecture: reducer quyết định transition,
        Context chia sẻ state, custom hook tạo API cho component, effect đồng bộ
        storage. UI không được sửa state trực tiếp. Khi thêm API thật, hãy đặt
        loading/error/success thành discriminated union.
      </p>
      <div id="chat-capstone">
        <ChatProvider>
          <div style={{ display: "flex", gap: 16 }}>
            <Sidebar />
            <ChatScreen />
          </div>
        </ChatProvider>
      </div>
      <div className="demo-section">
        <p>
          <strong>TODO 1:</strong> reducer với các action.
        </p>
        <p>
          <strong>TODO 2:</strong> Provider + derived unreadCount.
        </p>
        <p>
          <strong>TODO 3:</strong> useChat guard.
        </p>
        <p>
          <strong>TODO 4:</strong> persistence draft.
        </p>
        <p>
          <strong>TODO 5:</strong> tự mở rộng filter/action.
        </p>
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm cấu trúc
      </button>
      <KiemTra results={results} />
    </div>
  );
}

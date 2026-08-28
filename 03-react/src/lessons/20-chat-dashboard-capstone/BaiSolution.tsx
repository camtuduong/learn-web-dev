// ĐÁP ÁN — Bài 20: Chat Dashboard với React + TypeScript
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
function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case "conversation_selected":
      return { ...state, selectedId: action.id };
    case "draft_changed":
      return { ...state, draft: action.value };
    case "message_sent": {
      const content = state.draft.trim();
      if (!content) return state;
      return {
        ...state,
        draft: "",
        messages: [
          ...state.messages,
          {
            id: Math.max(0, ...state.messages.map((message) => message.id)) + 1,
            conversationId: state.selectedId,
            sender: "me",
            content,
            read: true,
          },
        ],
      };
    }
    case "message_read":
      return {
        ...state,
        messages: state.messages.map((message) =>
          message.id === action.id ? { ...message, read: true } : message,
        ),
      };
    case "messages_loaded":
      return { ...state, messages: [...action.messages] };
  }
}

type ChatContextValue = {
  state: ChatState;
  dispatch: React.Dispatch<ChatAction>;
  unreadCount: number;
};
const ChatContext = createContext<ChatContextValue | null>(null);
function ChatProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);
  const unreadCount = useMemo(
    () => state.messages.filter((message) => !message.read).length,
    [state.messages],
  );
  return (
    <ChatContext.Provider value={{ state, dispatch, unreadCount }}>
      {children}
    </ChatContext.Provider>
  );
}
function useChat(): ChatContextValue {
  const value = useContext(ChatContext);
  if (!value) throw new Error("useChat phải nằm trong ChatProvider");
  return value;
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
function usePersistDraft(draft: string): void {
  useEffect(() => {
    localStorage.setItem("react-capstone-draft", draft);
  }, [draft]);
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

export function Bai20ChatDashboard() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    setResults([
      {
        mota: "ChatProvider render sidebar",
        ok: !!document.querySelector("#chat-capstone-s aside"),
      },
      {
        mota: "ChatProvider render message list",
        ok: !!document.querySelector("#chat-capstone-s ul"),
      },
      {
        mota: "Composer có input + submit",
        ok:
          !!document.querySelector("#chat-capstone-s form input") &&
          !!document.querySelector("#chat-capstone-s form button"),
      },
      {
        mota: "unreadCount được derive",
        ok: document.body.textContent?.includes("tin chưa đọc") === true,
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 20: Chat Dashboard Capstone (ĐÁP ÁN)</h1>
      <div id="chat-capstone-s">
        <ChatProvider>
          <div style={{ display: "flex", gap: 16 }}>
            <Sidebar />
            <ChatScreen />
          </div>
        </ChatProvider>
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm cấu trúc
      </button>
      <KiemTra results={results} />
    </div>
  );
}

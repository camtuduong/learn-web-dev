// ĐÁP ÁN — Bài 15: useReducer và State Machine
import { useReducer, useState } from "react";
import { KiemTra } from "../../KiemTra.js";

interface Todo {
  id: number;
  title: string;
  done: boolean;
}
type TodoAction =
  | { type: "added"; title: string }
  | { type: "toggled"; id: number }
  | { type: "deleted"; id: number }
  | { type: "cleared_completed" };

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "added":
      return [
        ...state,
        {
          id: Math.max(0, ...state.map((todo) => todo.id)) + 1,
          title: action.title,
          done: false,
        },
      ];
    case "toggled":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo,
      );
    case "deleted":
      return state.filter((todo) => todo.id !== action.id);
    case "cleared_completed":
      return state.filter((todo) => !todo.done);
  }
}

function TodoReducerDemo() {
  const [todos, dispatch] = useReducer(todoReducer, [
    { id: 1, title: "Đọc reducer", done: false },
    { id: 2, title: "Viết action", done: true },
  ]);
  const [title, setTitle] = useState("");
  return (
    <div className="demo-section">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (title.trim()) dispatch({ type: "added", title: title.trim() });
          setTitle("");
        }}
        style={{ display: "flex", gap: 8 }}
      >
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Tên todo"
        />
        <button className="btn" type="submit">
          Thêm
        </button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <button
              className="btn outline"
              onClick={() => dispatch({ type: "toggled", id: todo.id })}
            >
              {todo.done ? "✅" : "⬜"}
            </button>{" "}
            {todo.title}
          </li>
        ))}
      </ul>
      <button
        className="btn danger"
        onClick={() => dispatch({ type: "cleared_completed" })}
      >
        Xoá việc xong
      </button>
    </div>
  );
}

type FetchState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };
type FetchAction<T> =
  | { type: "started" }
  | { type: "succeeded"; data: T }
  | { type: "failed"; message: string };
function fetchReducer<T>(
  _state: FetchState<T>,
  action: FetchAction<T>,
): FetchState<T> {
  switch (action.type) {
    case "started":
      return { status: "loading" };
    case "succeeded":
      return { status: "success", data: action.data };
    case "failed":
      return { status: "error", message: action.message };
  }
}
function taoInitialTodos(): Todo[] {
  return [
    { id: 1, title: "Todo đầu tiên", done: false },
    { id: 2, title: "Todo đã xong", done: true },
  ];
}
function demAction(actions: TodoAction[]): Record<TodoAction["type"], number> {
  return actions.reduce(
    (result, action) => ({ ...result, [action.type]: result[action.type] + 1 }),
    { added: 0, toggled: 0, deleted: 0, cleared_completed: 0 },
  );
}

export function Bai15UseReducer() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const banDau: Todo[] = [
      { id: 1, title: "A", done: false },
      { id: 2, title: "B", done: true },
    ];
    const sauThem = todoReducer(banDau, { type: "added", title: "C" });
    const sauToggle = todoReducer(sauThem, { type: "toggled", id: 1 });
    const sauXoa = todoReducer(sauToggle, { type: "deleted", id: 2 });
    setResults([
      {
        mota: "reducer added không sửa state cũ",
        ok: sauThem.length === 3 && banDau.length === 2,
      },
      {
        mota: "reducer toggled đảo đúng todo",
        ok: sauToggle[0]?.done === true,
      },
      {
        mota: "reducer deleted xoá đúng id",
        ok:
          sauXoa.some((todo) => todo.id === 1) &&
          !sauXoa.some((todo) => todo.id === 2),
      },
      {
        mota: "fetchReducer chuyển success đúng dữ liệu",
        ok:
          fetchReducer<number>(
            { status: "loading" },
            { type: "succeeded", data: 42 },
          ).status === "success",
      },
      {
        mota: "taoInitialTodos tạo 2 todo",
        ok: taoInitialTodos().length === 2,
      },
      {
        mota: "demAction đếm action",
        ok:
          demAction([
            { type: "added", title: "A" },
            { type: "added", title: "B" },
            { type: "deleted", id: 1 },
          ]).added === 2,
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 15: useReducer & State Machine (ĐÁP ÁN)</h1>
      <TodoReducerDemo />
      <button className="btn" onClick={chamDiem}>
        Chấm điểm pure functions
      </button>
      <KiemTra results={results} />
    </div>
  );
}

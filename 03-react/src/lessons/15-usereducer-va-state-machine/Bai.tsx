// ============================================================
// Bài 15: useReducer và State Machine
// ------------------------------------------------------------
// 📖 useState phù hợp với state nhỏ. Khi state có nhiều transition
//   liên quan (Todo, form nhiều bước, chat connection), nhiều setter
//   rải rác dễ tạo trạng thái không hợp lệ. `useReducer` gom mọi
//   transition vào một pure reducer:
//
//   nextState = reducer(currentState, action)
//
//   Action mô tả "điều gì đã xảy ra", reducer quyết định state mới.
//   Vì reducer là hàm thuần, ta test được mà không cần render React.
//   State machine đi xa hơn: chỉ mô tả các state hợp lệ và action
//   hợp lệ trong từng state, tránh các tổ hợp như loading=true và
//   error=true cùng lúc.
// ============================================================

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

// TODO 1: Hoàn thiện reducer Todo. Reducer phải pure: không push/splice
//   trực tiếp vào state cũ.
function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "added":
      // TODO: thêm { id: max id + 1, title: action.title, done: false }
      return state;
    case "toggled":
      // TODO: map, đảo done của id tương ứng
      return state;
    case "deleted":
      // TODO: filter bỏ id
      return state;
    case "cleared_completed":
      // TODO: filter chỉ giữ todo chưa done
      return state;
    default:
      return state;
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

// TODO 2: Viết generic `fetchReducer<T>(state: FetchState<T>, action: FetchAction<T>): FetchState<T>`
//   xử lý đủ 3 transition started/succeeded/failed.
function fetchReducer<T>(
  state: FetchState<T>,
  action: FetchAction<T>,
): FetchState<T> {
  // TODO
  return state;
}

// TODO 3: Viết `taoInitialTodos(): Todo[]` trả về một mảng mới với 2 todo mẫu.
//   Dùng làm lazy initializer cho useReducer để không tạo lại dữ liệu mỗi render.
function taoInitialTodos(): Todo[] {
  // TODO
  return [];
}

// TODO 4: Viết `demAction(actions: TodoAction[]): Record<TodoAction["type"], number>`
//   đếm số lần mỗi loại action xuất hiện, dùng reduce.
function demAction(actions: TodoAction[]): Record<TodoAction["type"], number> {
  // TODO
  return { added: 0, toggled: 0, deleted: 0, cleared_completed: 0 };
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
    const r = [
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
    ];
    setResults(r);
  }
  return (
    <div>
      <h1>Bài 15: useReducer & State Machine</h1>
      <p className="ly-thuyet">
        Khi state có nhiều transition, dùng{" "}
        <code>useReducer(reducer, initialState)</code>. Action là sự kiện,
        reducer là pure function. Discriminated union giúp state/action chỉ chứa
        những trạng thái hợp lệ và compiler bắt bạn xử lý đủ case.
      </p>
      <h2>Demo</h2>
      <TodoReducerDemo />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> Hoàn thiện <code>todoReducer</code> với 4
        action.
      </p>
      <p>
        <strong>TODO 2:</strong> Hoàn thiện generic <code>fetchReducer</code>.
      </p>
      <p>
        <strong>TODO 3–4:</strong> Lazy initializer và reducer đếm action.
      </p>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm pure functions
      </button>
      <KiemTra results={results} />
    </div>
  );
}

// ============================================================
// Bài 17: External Store và useSyncExternalStore
// ------------------------------------------------------------
// 📖 Context phù hợp khi dữ liệu thuộc cây React. Nhưng có những
//   state sống ngoài React: WebSocket connection, cache API, audio
//   player, online status hoặc store dùng chung nhiều framework.
//
//   `useSyncExternalStore(subscribe, getSnapshot)` là contract chính
//   thức để React đọc external store an toàn với concurrent rendering:
//   - getSnapshot phải trả snapshot ổn định khi store chưa đổi;
//   - subscribe đăng ký callback và trả hàm unsubscribe;
//   - store thay đổi thì gọi mọi listener.
//
//   Không nên tự viết `useEffect(() => store.subscribe(...))` tùy tiện:
//   có thể bỏ lỡ update giữa render và effect. Hook chính thức giúp
//   React tránh tearing (hai component nhìn thấy hai snapshot khác nhau).
// ============================================================

import { useSyncExternalStore, useState } from "react";
import { KiemTra } from "../../KiemTra.js";

type CounterStore = {
  getSnapshot: () => number;
  subscribe: (listener: () => void) => () => void;
  increment: () => void;
  reset: () => void;
};

function taoCounterStore(initialValue = 0): CounterStore {
  let value = initialValue;
  const listeners = new Set<() => void>();
  function notify() {
    listeners.forEach((listener) => listener());
  }
  return {
    getSnapshot: () => value,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    increment() {
      value += 1;
      notify();
    },
    reset() {
      value = initialValue;
      notify();
    },
  };
}

const counterStore = taoCounterStore(0);
function CounterExternalStore() {
  const value = useSyncExternalStore(
    counterStore.subscribe,
    counterStore.getSnapshot,
  );
  return (
    <div className="demo-section">
      <p>External count: {value}</p>
      <button className="btn" onClick={counterStore.increment}>
        Tăng ngoài React
      </button>
      <button
        className="btn outline"
        style={{ marginLeft: 8 }}
        onClick={counterStore.reset}
      >
        Reset
      </button>
    </div>
  );
}

interface Todo {
  id: number;
  title: string;
  done: boolean;
}
type TodoStore = {
  getSnapshot: () => readonly Todo[];
  subscribe: (listener: () => void) => () => void;
  add: (title: string) => void;
  toggle: (id: number) => void;
};

// TODO 1: Hoàn thiện `taoTodoStore()` theo contract CounterStore:
//   getSnapshot trả danh sách; subscribe thêm/xoá listener;
//   add thêm todo mới bằng mảng mới; toggle đảo done; sau mỗi mutation notify.
function taoTodoStore(): TodoStore {
  let todos: Todo[] = [{ id: 1, title: "Đọc external store", done: false }];
  const listeners = new Set<() => void>();
  function notify() {
    /* TODO: gọi listeners */
  }
  return {
    getSnapshot: () => todos,
    subscribe(listener) {
      // TODO: listeners.add(listener), return unsubscribe
      return () => undefined;
    },
    add(title) {
      // TODO: tạo id max+1, dùng todos = [...todos, ...], notify
    },
    toggle(id) {
      // TODO: dùng map tạo mảng mới, notify
    },
  };
}

const todoStore = taoTodoStore();
function TodoExternalStore() {
  const todos = useSyncExternalStore(
    todoStore.subscribe,
    todoStore.getSnapshot,
  );
  const soLuong = useStoreSelector(todoStore, (items) => items.length);
  const [title, setTitle] = useState("");
  return (
    <div className="demo-section">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (title.trim()) {
            todoStore.add(title.trim());
            setTitle("");
          }
        }}
      >
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Todo external"
        />
        <button className="btn" type="submit" style={{ marginLeft: 8 }}>
          Thêm
        </button>
      </form>
      <p>Store có {soLuong} todo</p>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <button
              className="btn outline"
              onClick={() => todoStore.toggle(todo.id)}
            >
              {todo.done ? "✅" : "⬜"}
            </button>{" "}
            {todo.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

// TODO 2: Viết `useStoreSelector<T, Selected>(store, selector)`:
//   dùng useSyncExternalStore để đọc snapshot, rồi return selector(snapshot).
//   Bản nâng cao: selector nên ổn định hoặc store nên có equality check.
function useStoreSelector<T, Selected>(
  store: {
    subscribe: (listener: () => void) => () => void;
    getSnapshot: () => T;
  },
  selector: (value: T) => Selected,
): Selected {
  // TODO
  return selector(store.getSnapshot());
}

export function Bai17ExternalStore() {
  const [results, setResults] = useState<
    { mota: string; ok: boolean; chiTiet?: string }[]
  >([]);
  function chamDiem() {
    const store = taoTodoStore();
    const truoc = store.getSnapshot().length;
    store.add("test");
    const sau = store.getSnapshot().length;
    store.toggle(1);
    const done = store.getSnapshot()[0]?.done;
    setResults([
      { mota: "Todo store add làm tăng số lượng", ok: sau === truoc + 1 },
      { mota: "Todo store toggle đổi trạng thái", ok: done === true },
      {
        mota: "Component useSyncExternalStore render được",
        ok: !!document.querySelector(".demo-section"),
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 17: External Store & useSyncExternalStore</h1>
      <p className="ly-thuyet">
        External store cần <code>subscribe</code> + <code>getSnapshot</code>.
        Dùng <code>useSyncExternalStore</code> thay vì tự đồng bộ bằng effect để
        React đọc snapshot nhất quán trong concurrent rendering.
      </p>
      <h2>Demo</h2>
      <CounterExternalStore />
      <h2>Bài tập</h2>
      <p>
        <strong>TODO 1:</strong> Hoàn thiện todo store và thử thêm/toggle.
      </p>
      <TodoExternalStore />
      <p>
        <strong>TODO 2:</strong> Hoàn thiện selector generic.
      </p>
      <div className="demo-section">
        <p>
          Đọc contract của <code>useStoreSelector</code>; selector phải trả dữ
          liệu dẫn xuất từ snapshot.
        </p>
      </div>
      <button className="btn" onClick={chamDiem}>
        Chấm điểm store
      </button>
      <KiemTra results={results} />
    </div>
  );
}

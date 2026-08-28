// ĐÁP ÁN — Bài 17: External Store và useSyncExternalStore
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
  const notify = () => listeners.forEach((listener) => listener());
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
function taoTodoStore(): TodoStore {
  let todos: Todo[] = [{ id: 1, title: "Đọc external store", done: false }];
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());
  return {
    getSnapshot: () => todos,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    add(title) {
      todos = [
        ...todos,
        {
          id: Math.max(0, ...todos.map((todo) => todo.id)) + 1,
          title,
          done: false,
        },
      ];
      notify();
    },
    toggle(id) {
      todos = todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      );
      notify();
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
function useStoreSelector<T, Selected>(
  store: {
    subscribe: (listener: () => void) => () => void;
    getSnapshot: () => T;
  },
  selector: (value: T) => Selected,
): Selected {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
  return selector(snapshot);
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
    setResults([
      { mota: "Todo store add làm tăng số lượng", ok: sau === truoc + 1 },
      {
        mota: "Todo store toggle đổi trạng thái",
        ok: store.getSnapshot()[0]?.done === true,
      },
      {
        mota: "useSyncExternalStore render được",
        ok: !!document.querySelector(".demo-section"),
      },
    ]);
  }
  return (
    <div>
      <h1>Bài 17: External Store & useSyncExternalStore (ĐÁP ÁN)</h1>
      <p className="ly-thuyet">
        Store bên ngoài React phải công khai subscribe/getSnapshot. Hook chính
        thức giúp concurrent rendering đọc snapshot không bị tearing.
      </p>
      <CounterExternalStore />
      <TodoExternalStore />
      <button className="btn" onClick={chamDiem}>
        Chấm điểm store
      </button>
      <KiemTra results={results} />
    </div>
  );
}

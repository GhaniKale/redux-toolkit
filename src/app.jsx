import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  increment,
  decrement,
  incrementByAmount,
  reset,
} from "./features/counter/counterSlice";

import {
  addTodo,
  toggleTodo,
  removeTodo,
  clearDone,
} from "./features/todos/todosSlice";

export default function App() {
  // Ambil state dari Redux store
  const count = useSelector((state) => state.counter.value);
  const todos = useSelector((state) => state.todos.items);

  // Buat kirim action ke Redux
  const dispatch = useDispatch();

  const [amount, setAmount] = useState(5);
  const [text, setText] = useState("");

  const doneCount = useMemo(
    () => todos.filter((t) => t.done).length,
    [todos]
  );

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>Redux Toolkit Demo</h1>

      {/* COUNTER */}
      <section style={{ padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
        <h2>Counter</h2>
        <p style={{ fontSize: 22 }}>
          Nilai: <b>{count}</b>
        </p>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => dispatch(decrement())}>-1</button>
          <button onClick={() => dispatch(increment())}>+1</button>
          <button onClick={() => dispatch(reset())}>Reset</button>
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 8, alignItems: "center" }}>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            style={{ width: 120 }}
          />
          <button onClick={() => dispatch(incrementByAmount(amount))}>
            + by amount
          </button>
        </div>
      </section>

      {/* TODOS */}
      <section
        style={{
          marginTop: 18,
          padding: 16,
          border: "1px solid #ddd",
          borderRadius: 12,
        }}
      >
        <h2>Todos</h2>
        <p>
          Total: <b>{todos.length}</b> | Done: <b>{doneCount}</b>
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const trimmed = text.trim();
            if (!trimmed) return;
            dispatch(addTodo(trimmed));
            setText("");
          }}
          style={{ display: "flex", gap: 8, marginBottom: 12 }}
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tambah todo..."
            style={{ flex: 1 }}
          />
          <button type="submit">Tambah</button>
        </form>

        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <button onClick={() => dispatch(clearDone())}>Hapus yang Done</button>
        </div>

        <ul style={{ paddingLeft: 18 }}>
          {todos.map((t) => (
            <li key={t.id} style={{ marginBottom: 8 }}>
              <label style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => dispatch(toggleTodo(t.id))}
                />
                <span style={{ textDecoration: t.done ? "line-through" : "none" }}>
                  {t.text}
                </span>

                <button
                  type="button"
                  onClick={() => dispatch(removeTodo(t.id))}
                  style={{ marginLeft: "auto" }}
                >
                  Hapus
                </button>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

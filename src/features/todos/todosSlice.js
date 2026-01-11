import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: "1", text: "Belajar Redux", done: false },
    { id: "2", text: "Bikin project kecil", done: true },
  ],
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.items.unshift(action.payload);
      },
      prepare: (text) => {
        return {
          payload: {
            id: nanoid(),
            text,
            done: false,
          },
        };
      },
    },
    toggleTodo: (state, action) => {
      const id = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) todo.done = !todo.done;
    },
    removeTodo: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((t) => t.id !== id);
    },
    clearDone: (state) => {
      state.items = state.items.filter((t) => !t.done);
    },
  },
});

export const { addTodo, toggleTodo, removeTodo, clearDone } = todosSlice.actions;

export default todosSlice.reducer;

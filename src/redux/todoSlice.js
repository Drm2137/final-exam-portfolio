import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    tasks: [],
    completedTasks: []
  },
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: Date.now(),
        text: action.payload,
        checked: false
      });
    },

    // ✅ Make toggle deterministic using the checkbox boolean
    toggleCheck: (state, action) => {
      const { id, checked } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) task.checked = checked;
    },

    // ✅ Only complete if checked; then move from tasks -> completedTasks
    completeTask: (state, action) => {
      const id = action.payload;
      const idx = state.tasks.findIndex((t) => t.id === id);
      if (idx === -1) return;

      const task = state.tasks[idx];
      if (!task.checked) return; // must be checked first

      state.tasks.splice(idx, 1);
      state.completedTasks.push({ ...task, checked: true });
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    }
  }
});

export const { addTask, toggleCheck, completeTask, deleteTask } =
  todoSlice.actions;

export default todoSlice.reducer;

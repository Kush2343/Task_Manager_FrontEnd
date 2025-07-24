import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../app/axiosConfig";
console.log("taskSlice loaded");

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const res = await axios.get("/tasks");
  return res.data;
});

export const addTask = createAsyncThunk("tasks/addTask", async ({ title, description }) => {
  await axios.post("/tasks", { title, description });
  const res = await axios.get("/tasks");
  return res.data;
});

export const updateTask = createAsyncThunk("tasks/updateTask", async ({ id, title, description }) => {
  await axios.put(`/tasks/${id}`, { title, description });
  const res = await axios.get("/tasks");
  return res.data;
});

export const deleteTask = createAsyncThunk("tasks/deleteTask", async (id) => {
  await axios.delete(`/tasks/${id}`);
  const res = await axios.get("/tasks");
  return res.data;
});


const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [],
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export default taskSlice.reducer;
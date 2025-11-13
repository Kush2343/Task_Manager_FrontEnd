import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./taskSlice"; 
console.log("store initialized");

const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
});

export default store;

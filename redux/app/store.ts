import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "../features/authSlice";
import { employeeReducer } from "../features/employeeSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    employee: employeeReducer,
  },
  devTools: process.env.NODE_ENV === "development",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export default store;

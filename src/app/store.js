import { configureStore } from "@reduxjs/toolkit";
import partnersReducer from "../features/partners/partnersSlice";

export const store = configureStore({
  reducer: {
    partners: partnersReducer,
  },
});

import { configureStore } from "@reduxjs/toolkit";
import headerReducer from "./HeaderSlice";
import detailReducer from "./DetailSlice";
 export const store = configureStore({
  reducer: {
    header: headerReducer,
    detail: detailReducer,
  },
})
import { createSlice } from "@reduxjs/toolkit";

const headerSlice = createSlice({
  name: "header",
  initialState: {
    vrNo: 0,
    vrDate: "",
    status: "A",
    acName: "",
    acAmt: 0,
  },
  reducers: {
    setHeaderFields: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
    },
    updateAmount: (state, action) => {
      state.acAmt = action.payload;
    },
    clearHeaderFields: (state) => {
      state.vrNo = 0;
      state.vrDate = "";
      state.status = "A";
      state.acName = "";
      state.acAmt = 0;
    },
   
  },
});

export const { setHeaderFields, updateAmount, clearHeaderFields } = headerSlice.actions;
export default headerSlice.reducer;

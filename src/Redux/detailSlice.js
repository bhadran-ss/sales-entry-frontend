import { createSlice } from "@reduxjs/toolkit";

const detailSlice = createSlice({
  name: "detail",
  initialState: {
    rows: [
      {
        slNo: 1,
        itemCode: "",
        itemName: "",
        description: "",
        qty: 0,
        rate: 0,
        amount: 0,
      },
    ],
  },
  reducers: {
    addRow: (state) => {
      console.log("addRow");
      state.rows.push({
        slNo: state.rows.length + 1,
        itemCode: "",
        itemName: "",
        description: "",
        qty: 0,
        rate: 0,
        amount: 0,
      });
    },
    updateRow: (state, action) => {
      const { slNo, field, value } = action.payload;
      const row = state.rows.find((r) => r.slNo === slNo);
      if (row) row[field] = value;
      if (field === "qty" || field === "rate") {
        row.amount = (parseFloat(row.qty) || 0) * (parseFloat(row.rate) || 0);
      }
    },
    removeRow: (state, action) => {
      const updatedRows = state.rows.filter((r) => r.slNo !== action.payload);

      state.rows = updatedRows.map((row, i) => ({
        ...row,
        slNo: i + 1,
      }));

    },
    clearRows: (state) => {
      state.rows = [];
    },
  },
});

export const selectTotalAmount = (state) =>
  state.detail.rows.reduce((sum, row) => sum + row.qty * row.rate, 0);

export const { addRow, updateRow, removeRow, clearRows } = detailSlice.actions;
export default detailSlice.reducer;

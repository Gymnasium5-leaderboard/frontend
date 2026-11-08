import { createSlice } from "@reduxjs/toolkit";

const categoryFilterSlice = createSlice({
  name: "category",
  initialState: 0,
  reducers: {
    setCategory: (_, actions) => {
      return actions.payload;
    },
  },
});

export default categoryFilterSlice.reducer;

export const { setCategory } = categoryFilterSlice.actions;

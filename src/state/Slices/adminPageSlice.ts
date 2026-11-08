import { createSlice } from "@reduxjs/toolkit";

const adminPageSlice = createSlice({
  name: "adminPageState",
  initialState: "review",
  reducers: {
    setPage: (_, actions) => {
      return actions.payload;
    },
  },
});

export default adminPageSlice.reducer;
export const { setPage } = adminPageSlice.actions;

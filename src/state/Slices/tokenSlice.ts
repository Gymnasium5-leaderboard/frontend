import { createSlice } from "@reduxjs/toolkit";

const tokenSlice = createSlice({
  name: "token",
  initialState: "",
  reducers: {
    setToken: (_, action) => {
      return action.payload;
    },
  },
});

export default tokenSlice.reducer;
export const { setToken } = tokenSlice.actions;

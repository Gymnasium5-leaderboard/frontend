import { createSlice } from "@reduxjs/toolkit";

const authModalSlice = createSlice({
  name: "authModal",
  initialState: false,
  reducers: {
    setModal: (_, payload) => {
      return payload.payload;
    },
  },
});

export const { setModal } = authModalSlice.actions;

export default authModalSlice.reducer;

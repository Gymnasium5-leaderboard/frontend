import { createSlice } from "@reduxjs/toolkit";

const SuccessNotificationSlice = createSlice({
  name: "success",
  initialState: "",
  reducers: {
    setSuccess: (_, actions) => {
      return actions.payload;
    },
  },
});

export default SuccessNotificationSlice.reducer;

export const { setSuccess } = SuccessNotificationSlice.actions;

import { createSlice } from "@reduxjs/toolkit";

const ErrorNotificationSlice = createSlice({
  name: "error",
  initialState: "",
  reducers: {
    setError: (_, actions) => {
      return actions.payload;
    },
  },
});

export default ErrorNotificationSlice.reducer;
export const { setError } = ErrorNotificationSlice.actions;

import { createSlice } from "@reduxjs/toolkit";

const classIdSlice = createSlice({
  name: "classId",
  initialState: 0,
  reducers: {
    setClassId: (_, actions) => {
      return actions.payload;
    },
  },
});

export default classIdSlice.reducer;

export const { setClassId } = classIdSlice.actions;

import { createSlice } from "@reduxjs/toolkit";

const partnersSlice = createSlice({
  name: "partners",
  initialState: {
    submissions: [],
  },
  reducers: {
    addPartnerRequest: (state, action) => {
      state.submissions.push({
        ...action.payload,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      });
    },
  },
});

export const { addPartnerRequest } = partnersSlice.actions;
export default partnersSlice.reducer;

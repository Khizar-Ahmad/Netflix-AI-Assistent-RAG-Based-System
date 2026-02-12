import { createSlice } from "@reduxjs/toolkit";
import { UserIF } from "@/type/dataType";

interface User{
  user:UserIF
}

const initialState = {
  user:{}
} as User;

const userSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const { setUser } = userSlice.actions;

const UserSlice = userSlice.reducer;
export default UserSlice;

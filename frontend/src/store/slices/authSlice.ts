import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  token: string;
  resetToken:string;
}



const initialState = {
  token: "",
 
} as AuthState;

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
  },
});

export const { setToken } = authSlice.actions;

const AuthSlice = authSlice.reducer;
export default AuthSlice;

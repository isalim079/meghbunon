import { createSlice } from "@reduxjs/toolkit";

interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: AuthUser | null;
  status: "unauthenticated" | "authenticated" | "loading";
}

const initialState: AuthState = {
  user: null,
  status: "unauthenticated",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
});

export default authSlice.reducer;

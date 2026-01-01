import { clearCookiesServer, setSessionServer } from "@/app/(server)/cookie";
import { userKey } from "@/assets/data/constants";
import { notif } from "@/libs/notification";
import { requestApi } from "@/libs/requestApi";
import { webStorage } from "@/libs/webStorage";
import { TAuthState } from "@/types/login";
import { TAsyncThunkPayload } from "@/types/redux";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const login = createAsyncThunk(
  "auth/login",
  async (payload: TAsyncThunkPayload, thunkAPI) => {
    try {
      const response = await requestApi({
        method: "post",
        endpoint: `/login`,
        body: payload,
      });

      const { token, ...data } = response.data.data;

      await setSessionServer(token);
      webStorage.set(userKey, data);

      return response.data;
    } catch (error: any) {
      console.error(error);
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || error.message
      );
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async (_, thunkAPI) => {
  try {
    await clearCookiesServer();
    thunkAPI.dispatch(signOut());
    webStorage.clear();
  } catch (error: any) {
    console.error(error);
    return thunkAPI.rejectWithValue(
      error?.response?.data?.message || error.message
    );
  }
});

const initialState: TAuthState = {
  user: null,
  isAppLoading: true,

  isLoginLoading: false,
  loginSuccess: null,
  loginError: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAppLoading = false;
    },
    signOut: (state) => {
      state.user = null;
    },
    resetLogin: (state) => {
      state.isLoginLoading = false;
      state.loginError = null;
      state.loginSuccess = null;
    },
  },
  extraReducers: (builder) => {
    return builder
      .addCase(login.pending, (state) => {
        state.loginError = null;
        state.loginSuccess = null;
        state.isLoginLoading = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoginLoading = false;
        state.loginError = action.payload;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.data;
        state.isLoginLoading = false;
        state.loginSuccess = action.payload?.message;
        notif.success({ description: action.payload?.message || "Success" });
      });
  },
});

export const { setUser, signOut, resetLogin } = authSlice.actions;
export const authReducer = authSlice.reducer;

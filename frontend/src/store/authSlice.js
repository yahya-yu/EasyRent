// authSlice: who is logged in. The token is kept in localStorage so a page refresh
// does not log the user out.
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiRequest } from '../api/client.js';

function loadSavedLogin() {
  try {
    return JSON.parse(localStorage.getItem('easyrent-login')) || { user: null, token: null };
  } catch {
    return { user: null, token: null };
  }
}

// Async actions. Each one has pending / fulfilled / rejected states automatically.
export const loginUser = createAsyncThunk('auth/login', (credentials) =>
  apiRequest('/auth/login', { method: 'POST', body: credentials })
);

export const registerUser = createAsyncThunk('auth/register', (details) =>
  apiRequest('/auth/register', { method: 'POST', body: details })
);

function saveLogin(state, action) {
  state.status = 'idle';
  state.user = action.payload.user;
  state.token = action.payload.token;
  localStorage.setItem('easyrent-login', JSON.stringify(action.payload));
}

const savedLogin = loadSavedLogin();

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: savedLogin.user,
    token: savedLogin.token,
    status: 'idle', // 'idle' | 'loading'
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem('easyrent-login');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(loginUser.fulfilled, saveLogin)
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'idle';
        state.error = action.error.message;
      })
      .addCase(registerUser.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(registerUser.fulfilled, saveLogin)
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'idle';
        state.error = action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;

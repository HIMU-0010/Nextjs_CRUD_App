// Authentication state management

import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api"
import { saveAuthToken, clearAuth, getAuthToken, getUserEmail } from "@/lib/auth"

interface AuthState {
  token: string | null
  email: string | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  token: null,
  email: null,
  isAuthenticated: false,
  loading: false,
  error: null,
}

export const login = createAsyncThunk("auth/login", async (email: string, { rejectWithValue }) => {
  try {
    const response = await apiClient.login(email)
    saveAuthToken(response.token, email)
    apiClient.setToken(response.token)
    return { token: response.token, email }
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : "Login failed")
  }
})

export const rehydrateAuth = createAsyncThunk("auth/rehydrate", async () => {
  const token = getAuthToken()
  const email = getUserEmail()
  if (token && email) {
    apiClient.setToken(token)
    return { token, email }
  }
  return null
})

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null
      state.email = null
      state.isAuthenticated = false
      state.error = null
      clearAuth()
      apiClient.setToken(null)
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<{ token: string; email: string }>) => {
        state.loading = false
        state.token = action.payload.token
        state.email = action.payload.email
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(rehydrateAuth.fulfilled, (state, action) => {
        if (action.payload) {
          state.token = action.payload.token
          state.email = action.payload.email
          state.isAuthenticated = true
        }
      })
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer

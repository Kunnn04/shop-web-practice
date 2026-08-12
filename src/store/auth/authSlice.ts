import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { ApiError } from '../../services/apiClient'
import * as authService from '../../services/authService'
import type { AuthUser, LoginPayload, RegisterPayload } from '../../services/authService'
import type { RootState } from '../index'
import { getToken, removeToken, setToken } from './authStorage'

type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'error'

type AuthState = {
  user: AuthUser | null
  token: string | null
  status: AuthStatus
  error?: string
}

const initialState: AuthState = {
  user: null,
  token: getToken(),
  status: getToken() ? 'loading' : 'idle',
}

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Unable to complete authentication request.'
}

export const registerUser = createAsyncThunk('auth/register', async (payload: RegisterPayload, { rejectWithValue }) => {
  try {
    const response = await authService.register(payload)
    setToken(response.data.token)
    return response.data
  } catch (error) {
    return rejectWithValue(getErrorMessage(error))
  }
})

export const loginUser = createAsyncThunk('auth/login', async (payload: LoginPayload, { rejectWithValue }) => {
  try {
    const response = await authService.login(payload)
    setToken(response.data.token)
    return response.data
  } catch (error) {
    return rejectWithValue(getErrorMessage(error))
  }
})

export const restoreSession = createAsyncThunk('auth/restoreSession', async (_, { rejectWithValue }) => {
  const token = getToken()

  if (!token) {
    return rejectWithValue('No saved session.')
  }

  try {
    const response = await authService.getMe()
    return {
      user: response.data.user,
      token,
    }
  } catch (error) {
    removeToken()
    return rejectWithValue(getErrorMessage(error))
  }
})

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      state.status = 'idle'
      state.error = undefined
      removeToken()
    },
    clearAuthError: (state) => {
      state.error = undefined
      if (state.status === 'error') {
        state.status = state.user ? 'authenticated' : 'idle'
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading'
        state.error = undefined
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.token = action.payload.token
        state.status = 'authenticated'
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.user = null
        state.token = null
        state.status = 'error'
        state.error = typeof action.payload === 'string' ? action.payload : 'Unable to register.'
      })
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = undefined
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.token = action.payload.token
        state.status = 'authenticated'
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.user = null
        state.token = null
        state.status = 'error'
        state.error = typeof action.payload === 'string' ? action.payload : 'Unable to log in.'
      })
      .addCase(restoreSession.pending, (state) => {
        if (state.token) {
          state.status = 'loading'
        }
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.token = action.payload.token
        state.status = 'authenticated'
        state.error = undefined
      })
      .addCase(restoreSession.rejected, (state) => {
        state.user = null
        state.token = null
        state.status = 'idle'
        state.error = undefined
      })
  },
})

export const { clearAuthError, logout } = authSlice.actions

export const selectAuthUser = (state: RootState) => state.auth.user
export const selectAuthStatus = (state: RootState) => state.auth.status
export const selectAuthError = (state: RootState) => state.auth.error
export const selectIsAuthenticated = (state: RootState) => Boolean(state.auth.user && state.auth.token)

export default authSlice.reducer

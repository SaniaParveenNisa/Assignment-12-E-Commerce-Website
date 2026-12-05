import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { mockApi } from '../../api/mockApi'

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try { return await mockApi.login(credentials) }
    catch (error) { return rejectWithValue(error.message) }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, isAuthenticated: false, status: 'idle', error: null },
  reducers: {
    logout(state) {
      state.user = null
      state.isAuthenticated = false
      state.status = 'idle'
      state.error = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(loginUser.pending, state => { state.status = 'loading'; state.error = null })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload
        state.isAuthenticated = true
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer

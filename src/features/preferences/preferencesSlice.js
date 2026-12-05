import { createSlice } from '@reduxjs/toolkit'

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState: { currency: 'USD', compact: false },
  reducers: {
    setCurrency(state, action) { state.currency = action.payload },
    toggleCompactMode(state) { state.compact = !state.compact }
  }
})

export const { setCurrency, toggleCompactMode } = preferencesSlice.actions
export default preferencesSlice.reducer

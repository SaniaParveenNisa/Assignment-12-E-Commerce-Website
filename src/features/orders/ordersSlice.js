import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { mockApi } from '../../api/mockApi'
import { clearCart, selectCartSubtotal, selectCartDiscount, selectCartTax } from '../cart/cartSlice'

export const placeOrder = createAsyncThunk(
  'orders/placeOrder',
  async (orderDetails, { getState, dispatch, rejectWithValue }) => {
    try {
      const state = getState()
      const order = await mockApi.placeOrder({
        ...orderDetails,
        user: state.auth.user,
        items: state.cart.items,
        total: selectCartSubtotal(state) - selectCartDiscount(state) + selectCartTax(state)
      })
      dispatch(clearCart())
      return order
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { items: [], status: 'idle', error: null, latestOrder: null },
  reducers: { clearLatestOrder(state) { state.latestOrder = null } },
  extraReducers: builder => {
    builder
      .addCase(placeOrder.pending, state => { state.status = 'loading'; state.error = null })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.latestOrder = action.payload
        state.items.unshift(action.payload)
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
  }
})

export const { clearLatestOrder } = ordersSlice.actions
export default ordersSlice.reducer

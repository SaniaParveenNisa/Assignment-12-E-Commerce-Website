import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart(state, action) {
      const product = action.payload
      const existing = state.items.find(item => item.id === product.id)
      if (existing) existing.quantity += 1
      else state.items.push({ ...product, quantity: 1 })
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload)
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload
      const item = state.items.find(product => product.id === id)
      if (item) {
        if (quantity <= 0) state.items = state.items.filter(product => product.id !== id)
        else item.quantity = Math.min(quantity, 99)
      }
    },
    clearCart(state) {
      state.items = []
    }
  }
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer

export const selectCartItems = state => state.cart.items
export const selectCartCount = state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
export const selectCartSubtotal = state => state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
export const selectCartDiscount = state => selectCartSubtotal(state) >= 500 ? 20 : 0
export const selectCartTax = state => (selectCartSubtotal(state) - selectCartDiscount(state)) * 0.1
export const selectCartTotal = state => selectCartSubtotal(state) - selectCartDiscount(state) + selectCartTax(state)

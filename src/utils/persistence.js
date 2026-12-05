const safeRead = (key, fallback) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export const loadPersistedState = () => ({
  cart: { items: safeRead('shopverse-cart', []) },
  auth: { user: safeRead('shopverse-user', null), isAuthenticated: Boolean(safeRead('shopverse-user', null)) },
  orders: { items: safeRead('shopverse-orders', []) },
  preferences: safeRead('shopverse-preferences', { currency: 'USD', compact: false })
})

export const persistState = (state) => {
  try {
    localStorage.setItem('shopverse-cart', JSON.stringify(state.cart.items))
    localStorage.setItem('shopverse-user', JSON.stringify(state.auth.user))
    localStorage.setItem('shopverse-orders', JSON.stringify(state.orders.items))
    localStorage.setItem('shopverse-preferences', JSON.stringify(state.preferences))
  } catch (error) {
    console.warn('ShopVerse persistence failed:', error)
  }
}

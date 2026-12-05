import { configureStore } from '@reduxjs/toolkit'
import productsReducer from '../features/products/productSlice'
import cartReducer from '../features/cart/cartSlice'
import authReducer from '../features/auth/authSlice'
import ordersReducer from '../features/orders/ordersSlice'
import preferencesReducer from '../features/preferences/preferencesSlice'
import { loggerMiddleware } from './loggerMiddleware'
import { loadPersistedState, persistState } from '../utils/persistence'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
    preferences: preferencesReducer
  },
  preloadedState: loadPersistedState(),
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(loggerMiddleware),
  devTools: true
})

store.subscribe(() => persistState(store.getState()))

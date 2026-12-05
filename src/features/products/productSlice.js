import { createAsyncThunk, createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit'
import { mockApi } from '../../api/mockApi'

const productsAdapter = createEntityAdapter()
const initialState = productsAdapter.getInitialState({
  status: 'idle',
  error: null,
  favorites: []
})

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (options = {}, { rejectWithValue }) => {
    try {
      return await mockApi.getProducts(options)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload
      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter(item => item !== id)
        : [...state.favorites, id]
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        productsAdapter.setAll(state, action.payload)
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
  }
})

export const { toggleFavorite } = productsSlice.actions
export default productsSlice.reducer

export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
  selectIds: selectProductIds
} = productsAdapter.getSelectors(state => state.products)

export const selectProductStatus = state => state.products.status
export const selectProductError = state => state.products.error
export const selectFavoriteIds = state => state.products.favorites

export const selectFilteredProducts = createSelector(
  [selectAllProducts, (_, filters) => filters],
  (products, filters = {}) => {
    const { category = 'All', search = '', brands = [], maxPrice = Infinity, sort = 'popular' } = filters
    const term = search.trim().toLowerCase()
    const result = products.filter(product => {
      const matchesCategory = category === 'All' || product.category === category
      const matchesSearch = !term || `${product.title} ${product.brand} ${product.category}`.toLowerCase().includes(term)
      const matchesBrand = brands.length === 0 || brands.includes(product.brand)
      return matchesCategory && matchesSearch && matchesBrand && product.price <= maxPrice
    })
    if (sort === 'low') result.sort((a, b) => a.price - b.price)
    if (sort === 'high') result.sort((a, b) => b.price - a.price)
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating)
    if (sort === 'popular') result.sort((a, b) => b.reviews - a.reviews)
    return result
  }
)

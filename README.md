# ShopVerse – Redux Toolkit E-commerce Application

A responsive React e-commerce frontend inspired by the supplied ShopVerse reference. Built with Redux Toolkit, React Router and Styled Components.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Demo login

- Email: `sania@example.com`
- Password: `123456`

The mock login accepts any valid email and a password of at least four characters. Checkout and order history are protected routes.

## Included functionality

- Product listing with category, search, brand, price and sort filters
- Product details, quantity selection, wishlist and cart
- Cart quantity updates, removal, subtotal, discount, tax and total
- Checkout form with shipping and payment selection
- Mock asynchronous login, product loading and order placement
- Pending, fulfilled and rejected states with retry/error UI
- `createEntityAdapter` normalized product state
- Memoized selector for filtered products
- Custom Redux action logger middleware and Redux DevTools support
- LocalStorage persistence for cart, user, orders and preferences (currency selector: USD / INR / EUR)
- Responsive layouts for desktop, tablet and mobile

## Assignment demonstration

1. Open browser DevTools and select the Redux tab (Redux DevTools extension) to inspect dispatched actions, state and diffs.
2. Open the browser console to see the custom action logger output.
3. Add products, refresh the page and verify that the cart is restored.
4. Log in, complete checkout and view order history.
5. In the Shop page, click **Test API error** to demonstrate the rejected request state, then use Retry to recover.
6. Inspect `src/features/products/productSlice.js` for `createEntityAdapter`, `createAsyncThunk`, `extraReducers` and memoized selectors.
7. Inspect `src/app/loggerMiddleware.js` for action logging.

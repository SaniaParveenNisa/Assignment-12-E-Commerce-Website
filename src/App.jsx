import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ThemeProvider } from 'styled-components'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Checkout from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import Orders from './pages/Orders'
import { fetchProducts } from './features/products/productSlice'
import { theme } from './styles/theme'
import styled from 'styled-components'

const Footer=styled.footer`background:#27003d;color:#eee;padding:30px 20px;text-align:center;font-size:12px;margin-top:65px`
export default function App(){
 const dispatch=useDispatch(),status=useSelector(s=>s.products.status)
 useEffect(()=>{if(status==='idle')dispatch(fetchProducts())},[dispatch,status])
 return <ThemeProvider theme={theme}><Header/><Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/shop" element={<Shop/>}/>
  <Route path="/product/:id" element={<ProductDetails/>}/>
  <Route path="/cart" element={<Cart/>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/checkout" element={<ProtectedRoute><Checkout/></ProtectedRoute>}/>
  <Route path="/confirmation" element={<ProtectedRoute><Confirmation/></ProtectedRoute>}/>
  <Route path="/orders" element={<ProtectedRoute><Orders/></ProtectedRoute>}/>
  <Route path="*" element={<main style={{padding:60,textAlign:'center'}}>Page not found</main>}/>
 </Routes><Footer>© {new Date().getFullYear()} ShopVerse. Shop Smart. Live Better.</Footer></ThemeProvider>
}

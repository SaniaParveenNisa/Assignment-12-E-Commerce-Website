import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingCart, UserRound, Search, Menu, X, Heart } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { selectCartCount } from '../features/cart/cartSlice'
import { logout } from '../features/auth/authSlice'
import { setCurrency } from '../features/preferences/preferencesSlice'
import { selectFavoriteIds } from '../features/products/productSlice'

const Bar = styled.header`
  position:sticky;top:0;z-index:20;color:white;background:linear-gradient(100deg,#350052 0%,#9a007b 52%,#ff8a00 100%);
  box-shadow:0 4px 18px #28003b22;
`
const Inner = styled.div`
  width:min(1240px,calc(100% - 40px));height:70px;margin:auto;display:flex;align-items:center;gap:28px;
  @media(max-width:700px){width:calc(100% - 24px);height:64px;gap:12px}
`
const Brand = styled(Link)`font-size:21px;font-weight:800;letter-spacing:-.8px;white-space:nowrap;display:flex;gap:9px;align-items:center`
const Nav = styled.nav`
  display:flex;align-items:center;gap:20px;margin-right:auto;
  a{font-size:13px;font-weight:600;opacity:.9} a.active{opacity:1;text-decoration:underline;text-underline-offset:7px}
  @media(max-width:760px){display:${p=>p.$open?'flex':'none'};position:absolute;top:64px;left:0;right:0;padding:18px 22px;background:#390052;flex-direction:column;align-items:flex-start}
`
const SearchBox = styled.form`
  display:flex;align-items:center;background:white;border-radius:30px;padding:0 12px;color:#817889;width:250px;
  input{border:0;outline:0;width:100%;padding:10px 5px;font-size:12px;color:#292333}
  @media(max-width:900px){width:190px}
  @media(max-width:520px){display:none}
`
const Actions = styled.div`display:flex;align-items:center;gap:15px;margin-left:auto;button,a{border:0;background:none;color:white;position:relative;padding:3px} .count{position:absolute;right:-7px;top:-8px;background:#fff;color:#d00078;border-radius:50%;font-size:10px;font-weight:800;padding:2px 5px}`
const MenuButton = styled.button`display:none;background:none;border:0;color:white;padding:4px;@media(max-width:760px){display:block}`
export default function Header(){
  const count=useSelector(selectCartCount), favs=useSelector(selectFavoriteIds), user=useSelector(s=>s.auth.user), currency=useSelector(s=>s.preferences.currency)
  const [open,setOpen]=useState(false),[query,setQuery]=useState('')
  const dispatch=useDispatch(),navigate=useNavigate()
  const submit=e=>{e.preventDefault();navigate(`/shop?search=${encodeURIComponent(query)}`);setOpen(false)}
  return <Bar><Inner>
    <MenuButton onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</MenuButton>
    <Brand to="/"><span>🛍️</span> ShopVerse</Brand>
    <Nav $open={open}><NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink><NavLink to="/shop" onClick={()=>setOpen(false)}>Shop</NavLink><NavLink to="/shop" onClick={()=>setOpen(false)}>Categories</NavLink><NavLink to="/orders" onClick={()=>setOpen(false)}>Orders</NavLink></Nav>
    <SearchBox onSubmit={submit}><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..."/></SearchBox>
    <Actions>
      <select aria-label="Currency preference" value={currency} onChange={e=>dispatch(setCurrency(e.target.value))} style={{maxWidth:72,border:0,borderRadius:8,padding:'5px',fontSize:11,color:'#4b087a',background:'#fff'}}><option value="USD">USD</option><option value="INR">INR</option><option value="EUR">EUR</option></select>
      <Link to="/shop?favorites=true" aria-label="Favorites"><Heart size={19}/><span className="count">{favs.length}</span></Link>
      <Link to="/cart" aria-label="Shopping cart"><ShoppingCart size={20}/><span className="count">{count}</span></Link>
      {user?<button title="Logout" onClick={()=>dispatch(logout())}><UserRound size={19}/></button>:<Link to="/login" aria-label="Login"><UserRound size={19}/></Link>}
    </Actions>
  </Inner></Bar>
}

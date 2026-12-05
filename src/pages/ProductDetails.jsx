import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { Heart, Star, ShieldCheck, Truck } from 'lucide-react'
import { selectProductById, selectProductStatus, toggleFavorite, selectFavoriteIds } from '../features/products/productSlice'
import { addToCart } from '../features/cart/cartSlice'
import { Page, Panel, GradientButton, OutlineButton, Spinner } from '../components/UI'

const Detail=styled(Panel)`padding:25px;display:grid;grid-template-columns:1fr 1fr;gap:35px;@media(max-width:700px){grid-template-columns:1fr;padding:16px}`
const Photo=styled.div`background:#f8f3fa;border-radius:15px;min-height:390px;display:grid;place-items:center;padding:25px;img{width:100%;height:350px;object-fit:contain;mix-blend-mode:multiply}`
const Info=styled.div`padding:15px 0;h1{font-size:clamp(25px,4vw,36px);margin:8px 0}.rating{color:#e99b00;font-size:14px}.price{font-size:30px;font-weight:800;color:#b20a48;margin:18px 0}.old{font-size:15px;color:#aaa;text-decoration:line-through;margin-left:10px}.desc{color:#777184;line-height:1.7}`
const Qty=styled.div`display:flex;align-items:center;gap:15px;margin:22px 0;button{border:1px solid #e5dce9;background:white;border-radius:8px;width:35px;height:35px}`
export default function ProductDetails(){
 const {id}=useParams(),dispatch=useDispatch(),product=useSelector(s=>selectProductById(s,id)),status=useSelector(selectProductStatus),favs=useSelector(selectFavoriteIds)
 const [qty,setQty]=useState(1)
 if(!product)return <Page><Panel style={{padding:40,textAlign:'center'}}>{status==='loading'?<><Spinner/>Loading product...</>:<>Product not found. <Link to="/shop">Return to shop</Link></>}</Panel></Page>
 const favorite=favs.includes(id)
 return <Page><Detail><Photo><img src={product.image} alt={product.title}/></Photo><Info><small>{product.category} / {product.brand}</small><h1>{product.title}</h1><div className="rating">{'★'.repeat(Math.round(product.rating))} <span style={{color:'#777184'}}>({product.reviews} reviews)</span></div><div className="price">${product.price.toFixed(2)} <span className="old">${product.oldPrice.toFixed(2)}</span></div><p className="desc">{product.description}</p><p><Truck size={16} style={{verticalAlign:'middle'}}/> Free delivery on eligible orders</p><p><ShieldCheck size={16} style={{verticalAlign:'middle'}}/> Secure purchase guarantee</p>
  <Qty><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button><b>{qty}</b><button onClick={()=>setQty(qty+1)}>+</button><span style={{color:'#777184',fontSize:12}}>{product.stock} available</span></Qty>
  <GradientButton onClick={()=>{for(let i=0;i<qty;i++)dispatch(addToCart(product))}}>Add to Cart</GradientButton> <OutlineButton onClick={()=>dispatch(toggleFavorite(id))}><Heart size={15} fill={favorite?'#e60078':'none'} color="#e60078" style={{verticalAlign:'middle'}}/> {favorite?'Saved':'Add to Wishlist'}</OutlineButton>
 </Info></Detail></Page>
}

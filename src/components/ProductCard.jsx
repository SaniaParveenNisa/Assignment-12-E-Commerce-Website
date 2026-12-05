import { Link } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { addToCart } from '../features/cart/cartSlice'
import { toggleFavorite, selectFavoriteIds } from '../features/products/productSlice'
import { GradientButton } from './UI'

const Card=styled.article`background:white;border:1px solid #eee6f1;border-radius:15px;overflow:hidden;transition:.2s;position:relative;&:hover{transform:translateY(-4px);box-shadow:0 12px 25px #30004f12}`
const Photo=styled(Link)`height:185px;background:#f7f1f8;display:grid;place-items:center;padding:15px;img{height:100%;width:100%;object-fit:contain;mix-blend-mode:multiply}`
const Info=styled.div`padding:14px;h3{font-size:14px;margin:0 0 7px}p{font-size:11px;color:#777184;margin:0 0 9px}`
const Price=styled.div`font-size:15px;font-weight:800;margin:7px 0 12px;span{font-size:11px;color:#aaa;text-decoration:line-through;font-weight:500;margin-left:7px}`
const Fav=styled.button`position:absolute;right:10px;top:10px;border:0;background:#fff;border-radius:50%;width:33px;height:33px;display:grid;place-items:center;color:${p=>p.$active?'#e60078':'#817889'};box-shadow:0 3px 12px #0001`
export default function ProductCard({product}){
 const dispatch=useDispatch(),favorites=useSelector(selectFavoriteIds),active=favorites.includes(product.id)
 return <Card><Fav $active={active} onClick={()=>dispatch(toggleFavorite(product.id))}><Heart size={16} fill={active?'currentColor':'none'}/></Fav>
  <Photo to={`/product/${product.id}`}><img src={product.image} alt={product.title}/></Photo>
  <Info><h3><Link to={`/product/${product.id}`}>{product.title}</Link></h3><p>{product.brand} · <Star size={11} fill="#f5a000" color="#f5a000" style={{display:'inline'}}/> {product.rating} ({product.reviews})</p>
   <Price>${product.price.toFixed(2)} <span>${product.oldPrice.toFixed(2)}</span></Price>
   <GradientButton style={{width:'100%',padding:'10px'}} onClick={()=>dispatch(addToCart(product))}>Add to Cart</GradientButton>
  </Info>
 </Card>
}

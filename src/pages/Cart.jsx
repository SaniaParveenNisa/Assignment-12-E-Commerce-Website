import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { Trash2, ArrowRight } from 'lucide-react'
import { removeFromCart, updateQuantity, selectCartItems, selectCartSubtotal, selectCartDiscount, selectCartTax, selectCartTotal } from '../features/cart/cartSlice'
import { Page, Panel, SectionTitle, GradientButton, OutlineButton } from '../components/UI'

const Layout=styled.div`display:grid;grid-template-columns:1.7fr 1fr;gap:20px;@media(max-width:760px){grid-template-columns:1fr}`
const Item=styled.div`display:grid;grid-template-columns:90px 1fr auto auto;align-items:center;gap:15px;padding:17px;border-bottom:1px solid #f0eaf2;img{width:85px;height:75px;object-fit:contain;background:#f8f3fa;border-radius:10px}.name{font-weight:700;font-size:14px}.sub{font-size:12px;color:#777184;margin-top:6px}.qty{display:flex;align-items:center;gap:9px;button{border:1px solid #e5dce9;background:white;border-radius:6px;width:27px;height:27px}}@media(max-width:550px){grid-template-columns:65px 1fr auto;img{width:62px;height:62px}.qty{grid-column:2}.remove{grid-column:3;grid-row:1}}`
const Summary=styled(Panel)`padding:22px;height:max-content;h3{margin:0 0 18px}.line{display:flex;justify-content:space-between;font-size:13px;margin:13px 0;color:#6c6473}.total{border-top:1px solid #eee;padding-top:16px;font-size:17px;font-weight:800;color:#b20a48}`
export default function Cart(){
 const dispatch=useDispatch(),items=useSelector(selectCartItems),subtotal=useSelector(selectCartSubtotal),discount=useSelector(selectCartDiscount),tax=useSelector(selectCartTax),total=useSelector(selectCartTotal)
 return <Page><SectionTitle>Your Shopping Cart ({items.reduce((s,i)=>s+i.quantity,0)} items)</SectionTitle>
 {items.length===0?<Panel style={{padding:55,textAlign:'center'}}><div style={{fontSize:45}}>🛒</div><h2>Your cart is empty</h2><p style={{color:'#777184'}}>Looks like you haven't added anything yet.</p><Link to="/shop"><GradientButton>Continue Shopping</GradientButton></Link></Panel>:
 <Layout><Panel>{items.map(item=><Item key={item.id}><img src={item.image} alt={item.title}/><div><div className="name">{item.title}</div><div className="sub">${item.price.toFixed(2)} each</div></div><div className="qty"><button onClick={()=>dispatch(updateQuantity({id:item.id,quantity:item.quantity-1}))}>−</button>{item.quantity}<button onClick={()=>dispatch(updateQuantity({id:item.id,quantity:item.quantity+1}))}>+</button></div><button className="remove" onClick={()=>dispatch(removeFromCart(item.id))} style={{border:0,background:'none',color:'#d7193f'}} aria-label="Remove item"><Trash2 size={17}/></button></Item>)}<div style={{padding:18}}><Link to="/shop"><OutlineButton>Continue Shopping</OutlineButton></Link></div></Panel>
 <Summary><h3>Price Details</h3><div className="line"><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div><div className="line"><span>Discount</span><b>-${discount.toFixed(2)}</b></div><div className="line"><span>Tax (10%)</span><b>${tax.toFixed(2)}</b></div><div className="line total"><span>Total</span><span>${total.toFixed(2)}</span></div><Link to="/checkout"><GradientButton style={{width:'100%',marginTop:12}}>Proceed to Checkout <ArrowRight size={16} style={{verticalAlign:'middle'}}/></GradientButton></Link></Summary></Layout>}
 </Page>
}

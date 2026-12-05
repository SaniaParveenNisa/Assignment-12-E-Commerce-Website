import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { placeOrder } from '../features/orders/ordersSlice'
import { selectCartItems, selectCartTotal } from '../features/cart/cartSlice'
import { Page, Panel, SectionTitle, Input, GradientButton } from '../components/UI'

const Columns=styled.div`display:grid;grid-template-columns:1.2fr .8fr;gap:20px;@media(max-width:760px){grid-template-columns:1fr}`
const Box=styled(Panel)`padding:24px;h3{margin:0 0 20px}label{display:block;font-size:12px;font-weight:650;margin:13px 0 7px}.radio{display:flex;align-items:center;gap:10px;font-size:13px;margin:13px 0}.radio input{accent-color:#d00078}`
export default function Checkout(){
 const [form,setForm]=useState({name:'',address:'',city:'Kolkata',pincode:'',payment:'Card'})
 const dispatch=useDispatch(),navigate=useNavigate(),items=useSelector(selectCartItems),total=useSelector(selectCartTotal),status=useSelector(s=>s.orders.status),error=useSelector(s=>s.orders.error)
 const change=e=>setForm({...form,[e.target.name]:e.target.value})
 const submit=async e=>{e.preventDefault();const result=await dispatch(placeOrder({shipping:form}));if(placeOrder.fulfilled.match(result))navigate('/confirmation')}
 if(!items.length)return <Page><Panel style={{padding:40,textAlign:'center'}}>Your cart is empty. <a href="/shop">Shop now</a></Panel></Page>
 return <Page><SectionTitle>Checkout</SectionTitle><Columns><Box as="form" onSubmit={submit}><h3>1. Shipping Address</h3><label>Full Name</label><Input name="name" value={form.name} onChange={change} required/><label>Address</label><Input name="address" value={form.address} onChange={change} required/><label>City</label><Input name="city" value={form.city} onChange={change} required/><label>Pincode</label><Input name="pincode" value={form.pincode} onChange={change} required pattern="[0-9]{6}" placeholder="6-digit pincode"/><h3 style={{marginTop:28}}>2. Payment Method</h3>{['Card','UPI','Cash on Delivery'].map(p=><label className="radio" key={p}><input type="radio" name="payment" value={p} checked={form.payment===p} onChange={change}/>{p}</label>)}{error&&<p style={{color:'#d7193f'}}>{error}</p>}<GradientButton disabled={status==='loading'} style={{width:'100%',marginTop:20}}>{status==='loading'?'Placing order...':`Place Order · $${total.toFixed(2)}`}</GradientButton></Box>
 <Box><h3>3. Order Review</h3>{items.map(i=><div key={i.id} style={{display:'flex',justifyContent:'space-between',gap:12,fontSize:13,margin:'14px 0'}}><span>{i.title} × {i.quantity}</span><b>${(i.price*i.quantity).toFixed(2)}</b></div>)}<hr style={{border:0,borderTop:'1px solid #eee'}}/><div style={{display:'flex',justifyContent:'space-between',fontWeight:800,marginTop:18}}>Total <span style={{color:'#b20a48'}}>${total.toFixed(2)}</span></div></Box></Columns></Page>
}

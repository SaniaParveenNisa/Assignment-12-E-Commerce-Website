import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { loginUser } from '../features/auth/authSlice'
import { Page, Panel, Input, GradientButton } from '../components/UI'

const Wrap=styled(Panel)`max-width:850px;margin:35px auto;display:grid;grid-template-columns: .85fr 1.15fr;overflow:hidden;@media(max-width:650px){grid-template-columns:1fr}`
const Welcome=styled.div`background:linear-gradient(145deg,#390052,#a50086 65%,#ff8c00);color:white;padding:55px 35px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;h2{font-size:30px;margin:14px 0 4px}`
const Form=styled.form`padding:45px 35px;h2{margin:0 0 24px}label{display:block;font-size:12px;font-weight:650;margin:15px 0 7px}.error{color:#d7193f;font-size:12px;margin:12px 0}`
export default function Login(){
 const [email,setEmail]=useState('sania@example.com'),[password,setPassword]=useState('123456')
 const dispatch=useDispatch(),navigate=useNavigate(),location=useLocation()
 const {status,error}=useSelector(s=>s.auth)
 const submit=async e=>{e.preventDefault();const result=await dispatch(loginUser({email,password}));if(loginUser.fulfilled.match(result))navigate(location.state?.from||'/')}
 return <Page><Wrap><Welcome><div style={{fontSize:60}}>🛍️</div><h2>ShopVerse</h2><p>Welcome Back!<br/>Login to continue shopping.</p></Welcome><Form onSubmit={submit}><h2>Login to your account</h2><label>Email Address</label><Input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/><label>Password</label><Input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={4}/>{error&&<p className="error">{error}</p>}<GradientButton disabled={status==='loading'} style={{width:'100%',marginTop:20}}>{status==='loading'?'Logging in...':'Login'}</GradientButton><p style={{fontSize:12,textAlign:'center',color:'#777184',marginTop:20}}>Demo login: enter any email and password (4+ characters).</p><p style={{fontSize:13,textAlign:'center'}}>Don't have an account? <Link to="/shop" style={{color:'#d00078'}}>Continue as guest</Link></p></Form></Wrap></Page>
}

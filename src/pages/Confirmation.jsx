import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import styled from 'styled-components'
import { CheckCircle2 } from 'lucide-react'
import { Page, Panel, GradientButton, OutlineButton } from '../components/UI'

const Success=styled(Panel)`max-width:720px;margin:45px auto;text-align:center;padding:55px 25px;.check{color:#16a34a}h1{font-size:30px;margin:18px 0 8px}p{color:#777184;line-height:1.6}`
export default function Confirmation(){
 const order=useSelector(s=>s.orders.latestOrder)
 return <Page><Success><CheckCircle2 className="check" size={70}/><h1>Order Placed Successfully!</h1><p>Your order {order?.id||'has'} has been placed.<br/>You will receive a confirmation shortly.</p>{order&&<p><b>Order total: ${Number(order.total).toFixed(2)}</b></p>}<Link to="/orders"><GradientButton>View Order Details</GradientButton></Link><div style={{marginTop:15}}><Link to="/shop"><OutlineButton>Continue Shopping</OutlineButton></Link></div></Success></Page>
}

import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import styled from 'styled-components'
import { Page, Panel, SectionTitle, OutlineButton } from '../components/UI'

const Order=styled(Panel)`padding:18px;margin-bottom:14px;display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;.id{font-weight:800}.muted{font-size:12px;color:#777184;margin-top:6px}.status{display:inline-block;background:#dcfce7;color:#15803d;border-radius:20px;padding:5px 10px;font-size:11px;font-weight:700}`
export default function Orders(){
 const orders=useSelector(s=>s.orders.items)
 return <Page><SectionTitle>My Orders</SectionTitle>{orders.length===0?<Panel style={{padding:45,textAlign:'center'}}><h3>No orders yet</h3><p style={{color:'#777184'}}>Your placed orders will appear here.</p><Link to="/shop"><OutlineButton>Start Shopping</OutlineButton></Link></Panel>:orders.map(o=><Order key={o.id}><div><div className="id">Order #{o.id}</div><div className="muted">Placed on {new Date(o.placedAt).toLocaleDateString()} · {o.items.length} products</div><div className="muted">{o.items.map(i=>`${i.title} × ${i.quantity}`).join(', ')}</div></div><div style={{textAlign:'right'}}><span className="status">{o.status}</span><div style={{fontWeight:800,marginTop:9}}>${Number(o.total).toFixed(2)}</div></div></Order>)}</Page>
}

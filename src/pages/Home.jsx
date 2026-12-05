import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { ArrowRight, Truck, ShieldCheck, Headphones } from 'lucide-react'
import { selectAllProducts, selectProductStatus } from '../features/products/productSlice'
import ProductCard from '../components/ProductCard'
import { Page, GradientButton, SectionTitle, Panel, Spinner } from '../components/UI'

const Hero=styled.section`
 min-height:370px;border-radius:22px;overflow:hidden;padding:55px 6%;color:white;display:flex;align-items:center;position:relative;
 background:radial-gradient(circle at 78% 50%,#ff7a28 0,transparent 32%),linear-gradient(115deg,#330052,#8b007f 58%,#f00076);
 .copy{max-width:440px;position:relative;z-index:1}h1{font-size:clamp(38px,5vw,58px);line-height:1.04;letter-spacing:-2px;margin:0 0 18px}
 p{font-size:17px;line-height:1.5;max-width:300px;margin:0 0 24px}.visual{position:absolute;right:7%;bottom:-25px;width:40%;height:100%;display:grid;place-items:center;font-size:clamp(130px,22vw,250px);filter:drop-shadow(0 20px 20px #22002d66)}
 @media(max-width:650px){padding:38px 25px;min-height:340px;.visual{right:-12%;opacity:.3;width:70%}.copy{max-width:100%}}
`
const Perks=styled.div`display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin:24px 0 44px;@media(max-width:600px){grid-template-columns:1fr}`
const Perk=styled(Panel)`display:flex;gap:13px;align-items:center;padding:17px;color:#4b087a;font-weight:700;font-size:13px`
const Grid=styled.div`display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;@media(max-width:900px){grid-template-columns:repeat(2,minmax(0,1fr))}@media(max-width:440px){gap:10px}`
export default function Home(){
 const products=useSelector(selectAllProducts),status=useSelector(selectProductStatus)
 return <Page>
  <Hero><div className="copy"><h1>Shop Smart.<br/>Live Better.</h1><p>Premium products at your fingertips ✨</p><Link to="/shop"><GradientButton>Shop Now <ArrowRight size={16} style={{verticalAlign:'middle'}}/></GradientButton></Link></div><div className="visual">🛒</div></Hero>
  <Perks><Perk><Truck/> Free shipping over $100</Perk><Perk><ShieldCheck/> Secure checkout</Perk><Perk><Headphones/> Dedicated support</Perk></Perks>
  <SectionTitle>Trending Products</SectionTitle>
  {status==='loading'?<Panel style={{padding:40,textAlign:'center'}}><Spinner/>Loading products...</Panel>:<Grid>{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</Grid>}
 </Page>
}

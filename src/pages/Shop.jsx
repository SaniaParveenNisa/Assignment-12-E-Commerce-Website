import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import styled from 'styled-components'
import { fetchProducts, selectFilteredProducts, selectProductStatus, selectProductError, selectFavoriteIds } from '../features/products/productSlice'
import ProductCard from '../components/ProductCard'
import { Page, Panel, SectionTitle, Spinner, GradientButton, OutlineButton } from '../components/UI'
import { categories } from '../data/products'

const Layout=styled.div`display:grid;grid-template-columns:235px 1fr;gap:22px;@media(max-width:760px){grid-template-columns:1fr}`
const Sidebar=styled(Panel)`padding:20px;height:max-content;h3{font-size:14px;margin:0 0 13px}label{display:flex;gap:9px;align-items:center;font-size:13px;margin:11px 0;color:#51495b}input{accent-color:#d00078}.group{margin-bottom:24px}`
const Toolbar=styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:17px;flex-wrap:wrap;select{border:1px solid #e7deeb;border-radius:9px;padding:10px;background:white}`
const Grid=styled.div`display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;@media(max-width:1000px){grid-template-columns:repeat(2,minmax(0,1fr))}@media(max-width:440px){gap:10px}`
const Empty=styled(Panel)`padding:55px 20px;text-align:center;color:#777184`
export default function Shop(){
 const dispatch=useDispatch()
 const [params,setParams]=useSearchParams()
 const [category,setCategory]=useState('All'),[search,setSearch]=useState(params.get('search')||''),[brand,setBrand]=useState([]),[maxPrice,setMaxPrice]=useState(500),[sort,setSort]=useState('popular')
 const status=useSelector(selectProductStatus),error=useSelector(selectProductError),favorites=useSelector(selectFavoriteIds)
 useEffect(()=>{setSearch(params.get('search')||'')},[params])
 const filters=useMemo(()=>({category,search,brands:brand,maxPrice,sort}),[category,search,brand,maxPrice,sort])
 const products=useSelector(state=>selectFilteredProducts(state,filters))
 const showFavorites=params.get('favorites')==='true'
 const visible=showFavorites?products.filter(p=>favorites.includes(p.id)):products
 const brands=['Apple','Boat','Sony','Nike','Zara','Puma','Accessorize']
 return <Page><SectionTitle>Explore Products</SectionTitle><Layout>
  <Sidebar><div className="group"><h3>Categories</h3>{categories.map(c=><label key={c}><input type="radio" checked={category===c} onChange={()=>setCategory(c)}/>{c}</label>)}</div>
   <div className="group"><h3>Maximum Price: ${maxPrice}</h3><input type="range" min="25" max="500" step="25" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))} style={{width:'100%'}}/></div>
   <div className="group"><h3>Filter by Brand</h3>{brands.map(b=><label key={b}><input type="checkbox" checked={brand.includes(b)} onChange={()=>setBrand(old=>old.includes(b)?old.filter(x=>x!==b):[...old,b])}/>{b}</label>)}</div>
   <OutlineButton onClick={()=>{setCategory('All');setBrand([]);setMaxPrice(500);setSearch('');setParams({})}}>Clear filters</OutlineButton>
  </Sidebar>
  <div><Toolbar><strong>{showFavorites?'Your Favorites':`${visible.length} Products`}</strong><div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Sort: Popularity</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="rating">Top Rated</option></select><button onClick={()=>dispatch(fetchProducts({shouldFail:true}))} style={{border:'1px solid #e7deeb',background:'#fff',borderRadius:9,padding:'10px 11px',fontSize:11,color:'#777184'}}>Test API error</button></div></Toolbar>
   {status==='loading'?<Empty><Spinner/>Loading products...</Empty>:status==='failed'?<Empty><h3>Something went wrong!</h3><p>{error}</p><GradientButton onClick={()=>dispatch(fetchProducts())}>Retry</GradientButton></Empty>:visible.length===0?<Empty><h3>No products found</h3><p>Try changing your search or filters.</p></Empty>:<Grid>{visible.map(p=><ProductCard key={p.id} product={p}/>)}</Grid>}
  </div>
 </Layout></Page>
}

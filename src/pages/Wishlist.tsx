import { useState } from 'react'
import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useWishlist, wishKey } from '../store/wishlist'
import { getProduct } from '../data'
import type { WishItem } from '../types'
import Photo from '../components/Photo'
import Modal from '../components/Modal'
export default function Wishlist(){
 const items=useWishlist(s=>s.items),remove=useWishlist(s=>s.remove)
 const [target,setTarget]=useState<WishItem|null>(null)
 const entries=items.flatMap(item=>{const product=getProduct(item.productId);return product?[{item,product}]:[]})
 return <main className="page wishlist"><h1>Wishlist</h1>
 {entries.length===0?<div className="empty-wish"><Heart size={40}/><p>찜한 상품이 없습니다</p><Link to="/">룩북 둘러보기</Link></div>:<div className="wish-list">
 {entries.map(({item,product})=><article key={wishKey(item)} className="wish-card"><Link to={'/product/'+product.id+'?'+new URLSearchParams({color:item.color,size:item.size}).toString()} state={{from:'/wishlist'}} className="wish-link">
  <Photo key={wishKey(item)} src={product.colors.find(c=>c.name===item.color)?.images[0]} alt={product.name} className="wish-thumb"/>
  <div className="wish-copy"><p>{product.name} IN {item.color}</p><strong>{item.color} · {item.size}</strong></div></Link>
  <button className="wish-heart icon-button" aria-label={product.name+' 찜 해제'} onClick={()=>setTarget(item)}><Heart size={24} fill="currentColor"/></button>
 </article>)}</div>}
 {target&&<Modal message="찜한 목록에서 삭제하시겠습니까?" onClose={()=>setTarget(null)} onConfirm={()=>{remove(target);setTarget(null)}}/>}
 </main>
}

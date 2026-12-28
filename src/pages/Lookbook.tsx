import { useRef, type CSSProperties } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { getCollection } from '../data'
import Photo from '../components/Photo'
import SlideArrows from '../components/SlideArrows'
export default function Lookbook(){
 const {id=''}=useParams()
 const collection=getCollection(id)
 const [search,setSearch]=useSearchParams()
 const start=useRef<number|null>(null)
 if(!collection)return <Navigate to="/" replace/>
 const count=collection.looks.length
 if(!count)return <main className="page">등록된 룩북 이미지가 없습니다.</main>
 const requested=Number(search.get('view')||0)
 const index=Number.isInteger(requested)&&requested>=0&&requested<count?requested:0
 const look=collection.looks[index]
 const change=(n:number)=>setSearch({view:String(n)},{replace:true})
 return <main className="page lookbook"><div className="look-stage" onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{if(start.current===null)return;const distance=e.changedTouches[0].clientX-start.current;start.current=null;if(Math.abs(distance)>50)change((index+(distance<0?1:-1)+count)%count)}}>
   <Photo key={look.image} src={look.image} alt={collection.title+' '+look.label} tone={['#e7e7e7','#d9d9d9','#cecece'][index%3]}/>
   {look.hotspots.map(h=><div key={h.productId} className={'hotspot '+h.direction} style={{left:h.x+'%',top:h.y+'%','--line':h.line+'cqw'} as CSSProperties}>
    <Link className="hotspot-hit" to={'/product/'+h.productId} state={{from:'/lookbook/'+collection.id+'?view='+index}} aria-label={h.label+' 상품 상세'}>
     <span className="hotspot-dot"/><span className="hotspot-leader"/><span className="hotspot-label">{h.label}</span>
    </Link></div>)}
   <SlideArrows index={index} count={count} onChange={change}/>
   <span className="sr-only" aria-live="polite">{index+1}/{count} {look.label}</span>
 </div></main>
}

import { useState, useEffect, type CSSProperties } from 'react'
import { ChevronDown, Heart } from 'lucide-react'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { getProduct, stockStatus } from '../data'
import { useWishlist, wishKey } from '../store/wishlist'
import type { Product, WishItem } from '../types'
import Modal from '../components/Modal'
import Photo from '../components/Photo'
import SlideArrows from '../components/SlideArrows'
import { Reveal } from '../components/Reveal';
export default function ProductDetail(){
 const {id=''}=useParams()
 const [search]=useSearchParams()
 const product=getProduct(id)
 if(!product)return <Navigate to="/" replace/>
 return <Detail key={id+search.toString()} product={product} initialColor={search.get('color')} initialSize={search.get('size')}/>
}
function Detail({product,initialSize,initialColor}:{product:Product;initialColor:string|null;initialSize:string|null}){
const [color, setColor] = useState(
  product.colors.some(c => c.name === initialColor)
    ? initialColor
    : product.colors[0]?.name ?? null
);
const [size,setSize]=useState(product.sizes.includes(initialSize||'')?initialSize:null)
 const [index,setIndex]=useState(0)
 const [stockOpen,setStockOpen]=useState(false)
 const [tab,setTab]=useState<'DELIVERY'|'DETAILS'|'SIZE GUIDE'|null>('DELIVERY')
 const [modal,setModal]=useState<'options'|'remove'|null>(null)
 const items=useWishlist(s=>s.items),add=useWishlist(s=>s.add),remove=useWishlist(s=>s.remove)
 const option=product.colors.find(c=>c.name===color)
 const display=option||product.colors[0]
 const item:WishItem|null=color&&size?{productId:product.id,color,size}:null
 const saved=!!item&&items.some(x=>wishKey(x)===wishKey(item))
 const count=option&&size?option.stock[size]??0:0
 const status=stockStatus(count)
 const sale=Math.round((1-product.price/product.originPrice)*100)
 const checkOptions=()=>{if(!item){setModal('options');return false}return true}
  useEffect(() => {
   const elements = document.querySelectorAll('.scroll-reveal');
 
   const observer = new IntersectionObserver(
     (entries) => {
       entries.forEach((entry) => {
         if (entry.isIntersecting) {
           entry.target.classList.add('visible');
           observer.unobserve(entry.target);
         }
       });
     },
     { threshold: 0.1 }
   );
 
   elements.forEach((el) => observer.observe(el));
 
   return () => observer.disconnect();
 }, []);
 return <main className="page detail">
  <div className="product-stage">
   <Photo key={display.name+index} src={display.images[index]} alt={product.name+' '+display.name+' '+(index+1)} tone={index===0?display.name==='BLACK'?'#e1e1e1':'#ededed':index===1?'#d2d2d2':'#e8e8e8'}/>
   <SlideArrows index={index} count={display.images.length} onChange={setIndex}/>
   <button className="product-heart icon-button" aria-label={saved?'찜 해제':'찜 등록'} aria-pressed={saved} onClick={()=>{if(!checkOptions()||!item)return;if(saved)setModal('remove');else add(item)}}><Heart size={36} fill={saved?'currentColor':'none'}/></button>
  </div>
  <Reveal>
  <section className="product-info"><h1>{product.name} IN {color}</h1><p className="product-code">{product.code}</p><p className="description">{product.description}</p>
   <div className="price">{sale>0&&<strong className="discount">{sale}%</strong>}<strong>{product.price.toLocaleString('ko-KR')}</strong>{sale>0&&<del>{product.originPrice.toLocaleString('ko-KR')}</del>}</div>
  </section>
  </Reveal>
   <Reveal>
  <section className="options">
<h2>COLOR</h2>
<div className="colors">
  {product.colors.map((c) => (
    <button
      key={c.name}
      className={`color-button ${color === c.name ? 'selected' : ''}`}
      aria-label={c.name}
      aria-pressed={color === c.name}
      style={{ '--swatch': c.hex } as CSSProperties}
      onClick={() => {
        setColor(c.name);
        setStockOpen(false);
        setIndex(i => Math.min(i, Math.max(0, c.images.length - 1)));
      }}
    >
      <span />
    </button>
  ))}
</div>   <h2>SIZE</h2><div className="sizes">{product.sizes.map(s=><button key={s} className={size===s?'selected':''} aria-pressed={size===s} onClick={()=>{setSize(s);setStockOpen(false)}}>{s}</button>)}</div>
  </section>
  </Reveal>
  <Reveal>
  <section className="stock">
   <button className="stock-toggle" aria-expanded={stockOpen} onClick={()=>{if(checkOptions())setStockOpen(!stockOpen)}}>재고 조회 <ChevronDown className={stockOpen?'rotated':''} size={24}/></button>
   {stockOpen&&item&&<div className="stock-result" aria-live="polite"><span>{color} / {size}</span><strong>남은 재고 {count}개</strong><span className={'stock-status '+status.className}>{status.label}</span></div>}
  </section>
  </Reveal>
  <Reveal>
  <section className="info-tabs">{(['DELIVERY','DETAILS','SIZE GUIDE'] as const).map(t=><div key={t}><button aria-expanded={tab===t} className={tab===t?'selected':''} onClick={()=>setTab(tab===t?null:t)}>{t}</button>{tab===t&&t!=='DELIVERY'&&<p>{t==='DETAILS'?product.details:product.sizeGuide}</p>}</div>)}{tab==='DELIVERY'&&<p>{product.delivery}</p>}
  </section>
  </Reveal>
  {modal&&<Modal message={modal==='options'?'해당 제품의 옵션을 모두 선택해주세요.':'찜한 목록에서 삭제하시겠습니까?'} onClose={()=>setModal(null)} onConfirm={modal==='remove'&&item?()=>{remove(item);setModal(null)}:undefined}/>}
 </main>
}

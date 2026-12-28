import { ChevronLeft, ChevronRight } from 'lucide-react'
export default function SlideArrows({index,count,onChange}:{index:number;count:number;onChange:(n:number)=>void}){
 if(count<2)return null
 return <><button className="slide-arrow prev" aria-label="이전 이미지" onClick={()=>onChange((index+count-1)%count)}><ChevronLeft size={24}/></button>
 <button className="slide-arrow next" aria-label="다음 이미지" onClick={()=>onChange((index+1)%count)}><ChevronRight size={24}/></button></>
}

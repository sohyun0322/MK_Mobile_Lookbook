import { ChevronLeft, Heart, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
export default function Header() {
  const {pathname, state} = useLocation()
  const navigate=useNavigate()
  const [menu,setMenu]=useState(false)
  const isDetail = pathname.startsWith('/product/') || pathname.startsWith('/lookbook/')
  return <><header className={'header '+(isDetail?'header-detail':'')}>
    <button className="icon-button" aria-label={isDetail?'뒤로 가기':menu?'메뉴 닫기':'메뉴 열기'} aria-expanded={isDetail?undefined:menu}
      onClick={() => isDetail ? (state?.from ? navigate(state.from) : navigate('/')) : setMenu(!menu)}>
      {isDetail?<ChevronLeft/>:menu?<X/>:<Menu/>}
    </button>
    <Link to="/" className="brand" onClick={()=>setMenu(false)} aria-label="홈">Matin Kim</Link>
    <Link to="/wishlist" className="icon-button" onClick={()=>setMenu(false)} aria-label="위시리스트"><Heart fill="currentColor" size={24}/></Link>
  </header>{menu&&!isDetail&&<nav className="menu-panel" aria-label="메인 메뉴">
    <Link to="/" onClick={()=>setMenu(false)}>LOOKBOOK</Link>
    <Link to="/wishlist" onClick={()=>setMenu(false)}>WISHLIST</Link>
  </nav>}</>
}

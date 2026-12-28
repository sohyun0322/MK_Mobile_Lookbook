import { useEffect } from 'react'
import { Route, Routes, Navigate, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Lookbook from './pages/Lookbook'
import ProductDetail from './pages/ProductDetail'
import Wishlist from './pages/Wishlist'
export default function App(){
 const {pathname}=useLocation()
 useEffect(() => {
  window.scrollTo(0, 0);
}, [pathname]);
 return <div className="app-shell"><Header key={pathname}/><Routes><Route path="/" element={<Home/>}/><Route path="/lookbook/:id" element={<Lookbook/>}/><Route path="/product/:id" element={<ProductDetail/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></div>
}

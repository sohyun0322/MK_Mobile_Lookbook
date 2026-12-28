import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
interface Props { message: string; onClose: () => void; onConfirm?: () => void }
export default function Modal({message,onClose,onConfirm}:Props){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const dialog=ref.current; dialog?.showModal(); return ()=>dialog?.close()},[])
 return <dialog ref={ref} className="modal" aria-label={message} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
  <div className="modal-content">
   <button className="modal-close" aria-label="닫기" onClick={onClose}><X size={18}/></button>
   <p>{message}</p>
   <div className="modal-actions">{onConfirm?<><button onClick={onConfirm}>예</button><button onClick={onClose}>아니오</button></>:<button onClick={onClose}>확인</button>}</div>
  </div>
 </dialog>
}

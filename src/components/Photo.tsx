import { useState } from 'react'
interface Props { src?: string; alt: string; className?: string; tone?: string }
export default function Photo({src, alt, className = '', tone = '#e5e5e5'}: Props) {
  const [failed, setFailed] = useState(false)
  return <div className={'photo '+className} style={{backgroundColor:tone}} role="img" aria-label={alt}>
    {src && !failed && <img src={import.meta.env.BASE_URL+src} alt="" onError={() => setFailed(true)} draggable={false} />}
  </div>
}

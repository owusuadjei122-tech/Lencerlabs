import { useEffect } from 'react'
import ShotImg from './ShotImg'

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', k)
    const o = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = o }
  }, [onClose])
  return (
    <div className="lbx" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="lbx-in" onClick={(e) => e.stopPropagation()}>
        <div className="lbx-h">
          <div><small>{item.tag}</small><b>{item.title}</b></div>
          <div className="lbx-a">
            {item.link && <a className="lbx-v" href={item.link} target="_blank" rel="noopener noreferrer">Visit live site ↗</a>}
            <button type="button" onClick={onClose} aria-label="Close">×</button>
          </div>
        </div>
        <div className="lbx-s"><ShotImg item={item} loading="eager" /></div>
      </div>
    </div>
  )
}

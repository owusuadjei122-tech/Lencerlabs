import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LENCERLY_URL } from '../config'
import { WORK } from '../data/work'

const BASE = [
  { t: 'Products', d: 'Lencerly and what is coming', to: '#products' },
  { t: 'Services', d: 'Systems, websites, apps, design', to: '#services' },
  { t: 'Selected work', d: 'Interfaces we are proud of', to: '#work' },
  { t: 'How we work', d: 'Four steps, no surprises', to: '#process' },
  { t: 'About', d: 'A software studio made in Ghana', to: '#about' },
  { t: 'Book a call', d: 'Start a project with us', to: '#contact' },
  { t: 'Lencerly', d: 'Open the school management platform', to: LENCERLY_URL, ext: true },
  { t: 'Privacy', d: 'How we handle your data', to: '/privacy' },
  { t: 'Terms', d: 'Terms of service', to: '/terms' },
]
const SLUG = { product: 'product-design', web: 'websites', brand: 'brand' }

export default function SearchPalette({ onClose }) {
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const ref = useRef(null)
  const nav = useNavigate()
  const all = useMemo(() => [...BASE, ...WORK.map((w) => ({ t: w.title, d: w.tag, to: `/work/${SLUG[w.cat]}` }))], [])
  const list = all.filter((x) => (x.t + ' ' + x.d).toLowerCase().includes(q.trim().toLowerCase())).slice(0, 8)
  useEffect(() => { ref.current?.focus() }, [])
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [onClose])
  const go = (x) => {
    onClose()
    if (!x) return
    if (x.ext) window.open(x.to, '_blank', 'noopener')
    else if (x.to.startsWith('#')) setTimeout(() => document.getElementById(x.to.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 30)
    else nav(x.to)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, list.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)) }
    if (e.key === 'Enter') go(list[idx])
  }
  return (
    <div className="spl" role="dialog" aria-modal="true" aria-label="Search the site" onClick={onClose}>
      <div className="spl-in" onClick={(e) => e.stopPropagation()}>
        <div className="spl-q">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input ref={ref} value={q} onChange={(e) => { setQ(e.target.value); setIdx(0) }} onKeyDown={onKey} placeholder="Search products, services, work…" aria-label="Search" />
          <button type="button" onClick={onClose} aria-label="Close search">Esc</button>
        </div>
        <ul>
          {list.map((x, i) => (
            <li key={x.t + x.to}><button type="button" className={i === idx ? 'on' : ''} onMouseEnter={() => setIdx(i)} onClick={() => go(x)}><b>{x.t}</b><span>{x.d}</span></button></li>
          ))}
          {!list.length && <li className="spl-e">Nothing found. Try “website” or “Lencerly”.</li>}
        </ul>
      </div>
    </div>
  )
}

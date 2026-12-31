import { useEffect, useRef, useState } from 'react'

const KEY = 'll-brand-intro-v1'

// A one-time welcome card that offers the brand guide. Shows once per browser, can be skipped.
export default function BrandIntro() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    let seen = false
    try { seen = localStorage.getItem(KEY) === '1' } catch { /* storage blocked: show once per visit */ }
    if (seen) return
    const t = setTimeout(() => setOpen(true), 1400)
    return () => clearTimeout(t)
  }, [])

  const close = () => {
    try { localStorage.setItem(KEY, '1') } catch { /* ignore */ }
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') close() }
    addEventListener('keydown', onKey)
    ref.current?.querySelector('a')?.focus()
    return () => removeEventListener('keydown', onKey)
  }, [open])

  if (!open) return null
  return (
    <div className="bi-back" onClick={close} role="presentation">
      <div className="bi" role="dialog" aria-modal="true" aria-labelledby="bi-t" ref={ref} onClick={(e) => e.stopPropagation()}>
        <svg className="bi-mark" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M12 8V38H27" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 40V10H21" fill="none" stroke="#FF7A59" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="bi-eye">New · Brand guidelines</span>
        <h2 id="bi-t">Two shapes.<br /><em>One fit.</em></h2>
        <p>Take a two minute look at how Lencer Labs looks, sounds and moves: the logo, colours, type and the one rule behind them.</p>
        <div className="bi-row">
          <a className="bi-go" href="/brand/" onClick={close}>See the brand</a>
          <button type="button" className="bi-skip" onClick={close}>Skip</button>
        </div>
      </div>
    </div>
  )
}

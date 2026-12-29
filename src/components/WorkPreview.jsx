import { useState } from 'react'
import A from './A'
import { WORK, CATS } from '../data/work'
import { Shot } from './WorkCard'

const FILTERS = [{ key: 'all', label: 'All' }, ...CATS.map((c) => ({ key: c.key, label: c.label }))]
const slugOf = (cat) => CATS.find((c) => c.key === cat).slug

function MiniCard({ item }) {
  return (
    <A className="wc wc-mini" href={`/work/${slugOf(item.cat)}`} aria-label={`${item.title}, ${item.tag}`}>
      <div className="wc-v"><Shot item={item} /></div>
      <div className="wc-b">
        <span className="wc-tag">{item.tag}</span>
        <h3>{item.title}</h3>
      </div>
    </A>
  )
}

function Row({ items, reverse }) {
  // repeat so the loop always fills the screen, then double it for a seamless -50% translate
  const base = Array.from({ length: Math.max(2, Math.ceil(8 / items.length)) }, () => items).flat()
  return (
    <div className="wrow">
      <div className={`wtrack${reverse ? ' rev' : ''}`}>
        {[0, 1].map((copy) => (
          <div className="wset" key={copy} aria-hidden={copy ? 'true' : undefined}>
            {base.map((it, i) => <MiniCard key={`${copy}-${i}`} item={it} />)}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function WorkPreview() {
  const [filter, setFilter] = useState('all')
  const items = WORK.filter((w) => filter === 'all' || w.cat === filter)
  const half = Math.ceil(items.length / 2)
  const a = items.slice(0, half)
  const b = items.slice(half).length ? items.slice(half) : items.slice().reverse()
  return (
    <section className="blk wsec" id="work">
      <div className="wrapx">
        <div className="sh2">
          <div>
            <span className="ey2">Selected work</span>
            <h2 className="hd">Interfaces we are <span className="hi2">proud of.</span></h2>
          </div>
          <div className="flt">
            {FILTERS.map((f) => (
              <button key={f.key} type="button" className={`fchip${filter === f.key ? ' on' : ''}`} onClick={() => setFilter(f.key)}>{f.label}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="wrows" key={filter}>
        <Row items={a} />
        <Row items={b} reverse />
      </div>
      <div className="wrapx wmore"><A className="btn d" href="/work">See all work <span className="ar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></A></div>
    </section>
  )
}

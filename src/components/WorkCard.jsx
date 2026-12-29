import { useState } from 'react'
import { WORK } from '../data/work'
import ShotImg from './ShotImg'
import Lightbox from './Lightbox'

const arrow = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
)

export function Frame({ item, children }) {
  return (
    <div className="wc-fr">
      <div className="wc-bar"><i /><i /><i /><span>{item.link ? item.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : item.title}</span></div>
      <div className={`wc-win${item.tall ? ' tall' : ''}`}>{children}</div>
    </div>
  )
}

export function Shot({ item }) {
  return (
    <Frame item={item}>
      {item.img2 ? (
        <div className="wc-duo"><ShotImg item={item} className="a" /><ShotImg item={item} src={item.img2} className="b" /></div>
      ) : (
        <ShotImg item={item} />
      )}
    </Frame>
  )
}

export default function WorkCard({ item, onOpen }) {
  return (
    <article className="wc">
      <button type="button" className="wc-v" onClick={() => onOpen(item)} aria-label={`View ${item.title} full size`}>
        <Shot item={item} />
        <span className="wc-hint">View full design</span>
      </button>
      <div className="wc-b">
        <span className="wc-tag">{item.tag}</span>
        <h3>{item.title}</h3>
        <p>{item.blurb}</p>
        <div className="wc-act">
          <button type="button" className="wc-btn" onClick={() => onOpen(item)}>View design</button>
          {item.link && <a className="wc-btn alt" href={item.link} target="_blank" rel="noopener noreferrer">Visit site {arrow}</a>}
        </div>
      </div>
    </article>
  )
}

export function ProjectGrid({ cat }) {
  const [open, setOpen] = useState(null)
  const items = WORK.filter((w) => w.cat === cat)
  return (
    <>
      <div className="wcg">
        {items.map((it) => <WorkCard key={it.id} item={it} onOpen={setOpen} />)}
      </div>
      {open && <Lightbox item={open} onClose={() => setOpen(null)} />}
    </>
  )
}

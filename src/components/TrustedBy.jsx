// PLACEHOLDER clients: these are made-up company names with simple generated marks,
// used only to show how the strip looks. Replace with real client logos (SVG/PNG)
// and make sure the "Trusted by" claim is true before launch.
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }
const LOGOS = [
  { name: 'Akoma Foods', style: { fontWeight: 800, letterSpacing: '-.04em' }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><path d="M14 24c-6-4-9-8-9-12a5 5 0 019-3 5 5 0 019 3c0 4-3 8-9 12z" /></svg> },
  { name: 'Nimbus Health', style: { fontWeight: 600, letterSpacing: '-.01em' }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><rect x="4" y="4" width="20" height="20" rx="6" /><path d="M14 9v10M9 14h10" /></svg> },
  { name: 'VOLTA', style: { fontWeight: 800, letterSpacing: '.22em', fontSize: 18 }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><path d="M16 3L6 16h7l-1 9 10-13h-7z" /></svg> },
  { name: 'Sankofa Learning', style: { fontFamily: 'Georgia,serif', fontStyle: 'italic', fontWeight: 700 }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><path d="M4 8l10-4 10 4-10 4z" /><path d="M8 11v6c0 2 3 4 6 4s6-2 6-4v-6" /></svg> },
  { name: 'orbitpay', style: { fontWeight: 700, letterSpacing: '-.05em', fontSize: 23 }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><circle cx="14" cy="14" r="4" /><ellipse cx="14" cy="14" rx="11" ry="5" transform="rotate(-30 14 14)" /></svg> },
  { name: 'BAOBAB STUDIO', style: { fontWeight: 700, letterSpacing: '.12em', fontSize: 15 }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><path d="M14 25V13M14 13c-4 0-9-2-9-6M14 13c4 0 9-2 9-6M14 17c-3 0-6-1-7-3M14 17c3 0 6-1 7-3" /></svg> },
  { name: 'Kente Cloud', style: { fontWeight: 600, letterSpacing: '-.02em' }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><path d="M8 21a6 6 0 010-12 8 8 0 0115 2 5 5 0 01-1 10z" /></svg> },
  { name: 'Harmattan Energy', style: { fontWeight: 800, letterSpacing: '-.03em' }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><circle cx="14" cy="14" r="5" /><path d="M14 3v3M14 22v3M3 14h3M22 14h3M6.2 6.2l2.1 2.1M19.7 19.7l2.1 2.1M6.2 21.8l2.1-2.1M19.7 8.3l2.1-2.1" /></svg> },
  { name: 'Pinnacle Realty', style: { fontFamily: 'Georgia,serif', fontWeight: 700 }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><path d="M3 24L12 6l5 10 3-5 5 13z" /></svg> },
  { name: 'Lumen Telecom', style: { fontWeight: 700, letterSpacing: '-.02em' }, mark: <svg width="28" height="28" viewBox="0 0 28 28" {...S}><path d="M5 11a13 13 0 0118 0M8.5 15a8 8 0 0111 0M12 19a3 3 0 014 0" /><circle cx="14" cy="23" r="1" /></svg> },
]
const ROW_A = LOGOS.slice(0, 5)
const ROW_B = LOGOS.slice(5)

function Row({ items, reverse }) {
  return (
    <div className="mq">
      <div className={`mt lgt${reverse ? ' rev' : ''}`}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} style={{ display: 'contents' }} aria-hidden={copy > 0 ? 'true' : undefined}>
            {items.map((l) => (
              <span className="lgp" key={l.name}>
                {l.mark}
                <b style={l.style}>{l.name}</b>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TrustedBy() {
  return (
    <section className="blk ctr" id="trusted">
      <div className="wrapx">
        <h2 className="hd" style={{ fontSize: 34 }}>
          Trusted by <em className="ind">companies</em> and organisations
        </h2>
      </div>
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse />
    </section>
  )
}

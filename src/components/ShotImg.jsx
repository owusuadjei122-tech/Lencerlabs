import { useState } from 'react'

// Image with a fallback chain: local file -> live screenshot service -> styled tile.
export default function ShotImg({ item, src, alt, className, loading = 'lazy' }) {
  const chain = [src || item.img]
  if (item.shot) chain.push(`https://image.thum.io/get/width/1100/crop/2200/noanimate/${item.shot}`)
  const [i, setI] = useState(0)
  if (i >= chain.length) {
    const f = item.fallback || { bg: '#1B1C4B', fg: '#fff', name: item.title, sub: item.tag }
    return (
      <div className={`shfb ${className || ''}`} style={{ background: f.bg, color: f.fg }} role="img" aria-label={alt || item.title}>
        <b>{f.name}</b><span>{f.sub}</span><i />
      </div>
    )
  }
  return <img className={className} src={chain[i]} alt={alt || item.title} loading={loading} decoding="async" onError={() => setI(i + 1)} />
}

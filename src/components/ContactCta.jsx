import { useState } from 'react'
import { SUPPORT_EMAIL } from '../config'

const TYPES = ['Website', 'Mobile app', 'Management system', 'E-commerce', 'Not sure yet']

// Opens the visitor's email app with the details filled in.
// To collect enquiries without email, connect this form to a service such as Formspree or your own API.
export default function ContactCta() {
  const [email, setEmail] = useState('')
  const [types, setTypes] = useState([])
  const toggle = (t) => setTypes((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent('New project enquiry')
    const body = encodeURIComponent(
      `Hi Lencer Labs,\n\nI would like to talk about a project.\n\nType: ${types.join(', ') || 'Not sure yet'}\nMy email: ${email}\n`,
    )
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`
  }
  return (
    <section className="blk" id="contact">
      <div className="wrapx">
        <div className="cta">
          <div className="blob b1" />
          <div className="blob b2" />
          <div className="llw">
            <svg viewBox="0 0 48 48" width="420" height="420" aria-hidden="true"><use href="#llw" /></svg>
          </div>
          <div style={{ position: 'relative' }}>
            <span className="ey" style={{ background: 'rgba(255,255,255,.18)', color: '#fff' }}>
              <i style={{ background: '#FFC15A' }} />Let’s build together
            </span>
            <h2>Ready to build something people rely on?</h2>
            <p>Tell us about your idea. We will reply within one working day with next steps.</p>
            <form className="frm" onSubmit={submit}>
              <input type="email" required placeholder="Your email address" aria-label="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button className="btn y" type="submit">Start a project <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
            </form>
            <div className="opt">
              {TYPES.map((t) => (
                <button type="button" key={t} className={`chipb${types.includes(t) ? ' on' : ''}`} aria-pressed={types.includes(t)} onClick={() => toggle(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import A from './A'
import ThemeToggle from './ThemeToggle'

export default function Nav() {
  return (
    <>
<div className="wrapx"><div className="nav">
<A className="lgx" href="/"><svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true"><use href="#ll" /></svg><span className="wm" style={{fontSize:"24px",color:"#12131A"}}>lencer<b>labs</b></span></A>
<nav><A href="#products">Products</A><A href="#services">Services</A><A href="#work">Work</A><A href="#process">Process</A><A href="#about">About</A></nav>
<div className="nav-r"><ThemeToggle className="thm" /><A className="btn d sm" href="#contact">Book a call <span className="ar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></A></div></div></div>



    </>
  )
}

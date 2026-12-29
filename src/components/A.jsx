import { Link, useLocation } from 'react-router-dom'

// One link component for the whole site:
// - /path            -> client-side route
// - #section         -> scrolls on the home page, or goes to /#section from other pages
// - http(s):, mailto -> normal link (web links open in a new tab)
export default function A({ href, children, ...rest }) {
  const { pathname } = useLocation()
  if (!href) return <a {...rest}>{children}</a>
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    )
  }
  if (/^(mailto:|tel:)/.test(href)) return <a href={href} {...rest}>{children}</a>
  if (href === '/' && pathname === '/') {
    return (
      <a href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} {...rest}>
        {children}
      </a>
    )
  }
  if (href.startsWith('#')) {
    return pathname === '/' ? (
      <a
        href={href}
        {...rest}
        onClick={(e) => {
          rest.onClick?.(e)
          const el = document.getElementById(href.slice(1))
          if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
        }}
      >{children}</a>
    ) : (
      <Link to={`/${href}`} {...rest}>{children}</Link>
    )
  }
  return <Link to={href} {...rest}>{children}</Link>
}

import { useEffect, useState, useCallback } from 'react'

const KEY = 'll-theme'
function read() {
  try {
    const s = localStorage.getItem(KEY)
    if (s === 'dark' || s === 'light') return s
  } catch (e) { /* storage can be blocked */ }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function useTheme() {
  const [theme, setTheme] = useState(() => (typeof document !== 'undefined' && document.documentElement.dataset.theme) || 'light')
  useEffect(() => { setTheme(read()) }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const m = document.querySelector('meta[name="theme-color"]')
    if (m) m.setAttribute('content', theme === 'dark' ? '#0B0C1A' : '#14165C')
  }, [theme])
  const toggle = useCallback(() => {
    setTheme((t) => {
      const n = t === 'dark' ? 'light' : 'dark'
      try { localStorage.setItem(KEY, n) } catch (e) { /* ignore */ }
      return n
    })
  }, [])
  return [theme, toggle]
}

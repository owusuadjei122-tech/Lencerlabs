import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'

// VITE_PREVIEW=1 is only used for the shareable in-browser preview build (no URL routing).
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter
import './styles.css'
import './dark.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)

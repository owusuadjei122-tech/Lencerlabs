import { Routes, Route } from 'react-router-dom'
import Defs from './components/Defs'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import Work from './pages/Work'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <Defs />
      <ScrollManager />
      <div className="lx">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:category" element={<Work />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}

import { useEffect } from 'react'
import { useParams, useLocation } from 'react-router-dom'
import Announcement from '../components/Announcement'
import Nav from '../components/Nav'
import WorkHero from '../components/WorkHero'
import WorkSections from '../components/WorkSections'
import ContactCta from '../components/ContactCta'
import Footer from '../components/Footer'
import usePageMeta from '../usePageMeta'

const SECTIONS = ['product-design', 'websites', 'brand']

export default function Work() {
  usePageMeta('Our work | Lencer Labs', 'Product design, websites and brand work from Lencer Labs.')
  const { category } = useParams()
  const { hash } = useLocation()
  useEffect(() => {
    if (category && SECTIONS.includes(category) && !hash) {
      const t = setTimeout(() => document.getElementById(category)?.scrollIntoView({ behavior: 'smooth' }), 80)
      return () => clearTimeout(t)
    }
  }, [category, hash])
  return (
    <div className="lx-page">
      <Announcement />
      <Nav />
      <WorkHero />
      <WorkSections />
      <ContactCta />
      <Footer />
    </div>
  )
}

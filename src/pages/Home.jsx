import Announcement from '../components/Announcement'
import Hero from '../components/Hero'
import TrustedBy from '../components/TrustedBy'
import Services from '../components/Services'
import Products from '../components/Products'
import WorkPreview from '../components/WorkPreview'
import Process from '../components/Process'
import Principles from '../components/Principles'
import About from '../components/About'
import ContactCta from '../components/ContactCta'
import Footer from '../components/Footer'
import BrandIntro from '../components/BrandIntro'
import usePageMeta from '../usePageMeta'

export default function Home() {
  usePageMeta(
    'Lencer Labs: software studio made in Ghana',
    'Lencer Labs designs, builds and ships software people rely on: management systems, websites, mobile apps and product design. Makers of Lencerly.',
  )
  return (
    <>
      <Announcement />
      <Hero />
      <main>
        <TrustedBy />
        <Services />
        <Products />
        <WorkPreview />
        <Process />
        <Principles />
        <About />
        <ContactCta />
      </main>
      <Footer />
      <BrandIntro />
    </>
  )
}

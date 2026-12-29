import Announcement from '../components/Announcement'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import A from '../components/A'
import usePageMeta from '../usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found | Lencer Labs', 'This page could not be found.')
  return (
    <>
      <Announcement />
      <Nav />
      <main className="legal">
        <div className="wrapx">
          <span className="ey2">404</span>
          <h1>We could not find that page.</h1>
          <p className="lead2">It may have moved, or the link may be wrong.</p>
          <A className="btn d" href="/">Back to the homepage</A>
        </div>
      </main>
      <Footer />
    </>
  )
}

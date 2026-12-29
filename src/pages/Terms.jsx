import Announcement from '../components/Announcement'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import usePageMeta from '../usePageMeta'
import { COMPANY, SUPPORT_EMAIL } from '../config'

// NOTE: This is a starting template, not legal advice. Have a Ghanaian lawyer review it before launch.
export default function Terms() {
  usePageMeta('Terms of use | Lencer Labs', 'The terms for using the Lencer Labs website.')
  return (
    <>
      <Announcement />
      <Nav />
      <main className="legal">
        <div className="wrapx">
          <span className="ey2">LEGAL</span>
          <h1>Terms of use</h1>
          <p className="upd">Last updated: 28 December 2026</p>
          <p className="lead2">These terms explain the rules for using this website.</p>
        <h2>Using this website</h2>
        <p>By using this website you agree to these terms. If you do not agree, please do not use it. These terms cover the website only. Our products and services (such as Lencerly) are covered by separate agreements.</p>

        <h2>Acceptable use</h2>
        <p>Please do not misuse the site: no attempts to break or overload it, no unlawful use, and no copying our content to pass it off as your own.</p>

        <h2>Our content and brand</h2>
        <p>The text, design, logos and illustrations on this website belong to {COMPANY.name} or our licensors. “Lencer Labs” and “Lencerly” are our names and marks. You may share links to the site, but you need our written permission to reuse our content or brand.</p>

        <h2>Information, not advice</h2>
        <p>We work hard to keep the information here accurate and up to date, but it is provided for general information and may change without notice. Nothing on this website is a binding offer. Prices and features are confirmed in a written proposal or agreement.</p>

        <h2>Links to other sites</h2>
        <p>This website may link to other websites, including Lencerly. We are not responsible for the content or practices of sites we do not run.</p>

        <h2>Liability</h2>
        <p>To the fullest extent the law allows, we are not liable for any loss arising from your use of this website or reliance on its content. Nothing in these terms limits liability that cannot be limited by law.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the Republic of Ghana, and the courts of Ghana have jurisdiction over any dispute.</p>

        <h2>Changes and contact</h2>
        <p>We may update these terms from time to time. Questions? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>

        </div>
      </main>
      <Footer />
    </>
  )
}

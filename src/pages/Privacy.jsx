import Announcement from '../components/Announcement'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import usePageMeta from '../usePageMeta'
import { COMPANY, SUPPORT_EMAIL } from '../config'

// NOTE: This is a starting template, not legal advice. Have a Ghanaian lawyer review it before launch.
export default function Privacy() {
  usePageMeta('Privacy notice | Lencer Labs', 'How Lencer Labs collects, uses and protects personal information on this website.')
  return (
    <>
      <Announcement />
      <Nav />
      <main className="legal">
        <div className="wrapx">
          <span className="ey2">LEGAL</span>
          <h1>Privacy notice</h1>
          <p className="upd">Last updated: 28 December 2026</p>
          <p className="lead2">This notice explains what we do with personal information when you visit this website or get in touch with us.</p>
        <h2>Who we are</h2>
        <p>{COMPANY.name} (“we”, “us”) is a software studio based in Ghana. Registration: {COMPANY.registration}. Address: {COMPANY.address}. You can reach us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>

        <h2>What we collect</h2>
        <p>When you contact us or start a project we receive the details you choose to send, such as your name, email address and a description of your project.</p>
        <p>Our hosting provider records basic technical data (such as IP address, browser type and pages requested) in server logs for security and reliability. We do not use advertising cookies. If we add analytics in future we will update this notice.</p>

        <h2>Why we use it</h2>
        <p>To reply to your enquiry, prepare proposals, deliver and support our services, keep this website secure, and meet legal obligations. We only use your information for the purpose you gave it to us.</p>

        <h2>Sharing</h2>
        <p>We do not sell personal information. We share it only with service providers who help us run our business (for example email and hosting providers) under appropriate safeguards, or where the law requires it.</p>

        <h2>How long we keep it</h2>
        <p>We keep enquiry details for as long as needed to respond and to run any project that follows, then delete or anonymise them, unless the law requires us to keep them longer.</p>

        <h2>Your rights</h2>
        <p>Under the Data Protection Act, 2012 (Act 843) you can ask to access, correct or delete your personal information, and object to how we use it. Email us and we will respond within a reasonable time. You may also complain to the Data Protection Commission of Ghana.</p>

        <h2>Lencerly and your school’s data</h2>
        <p>Lencerly is our school management product. Schools decide what student and staff information they enter, and we process that information on their behalf under our agreement with them. Lencerly has its own privacy terms.</p>

        <h2>Children</h2>
        <p>This website is not aimed at children. Please do not send us personal information about a child unless you are their parent, guardian or school.</p>

        <h2>Changes</h2>
        <p>We may update this notice from time to time. The date at the top shows when it last changed.</p>

        </div>
      </main>
      <Footer />
    </>
  )
}

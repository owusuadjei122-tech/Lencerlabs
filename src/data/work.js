const B = import.meta.env.BASE_URL
// All portfolio items live here. Images are in /public/work.
// cat: 'product' | 'web' | 'brand'
export const WORK = [
  { id: 'lencerly-landing', cat: 'product', tag: 'Product design', title: 'Lencerly landing page', blurb: 'The marketing site for our school management platform: hero, pricing, FAQ and a mobile-first layout.', img: B + 'work/lencerly-landing.jpg', tall: true, link: null },
  { id: 'lencerly-dashboard', cat: 'product', tag: 'Product design', title: 'Lencerly dashboard', blurb: 'The real school dashboard: students, attendance, fees and activity at a glance. Light and dark.', img: B + 'work/lencerly-dashboard.jpg', img2: B + 'work/lencerly-dashboard-dark.jpg', tall: false, link: null },
  { id: 'kayt', cat: 'product', tag: 'Product design', title: 'Kwaku Yeboah ministry site', blurb: 'A worship ministry website with events, videos, testimonies and a registration flow.', img: B + 'work/kayt.jpg', tall: true, link: null },
  { id: 'norma', cat: 'product', tag: 'Product design', title: 'Norma site redesign', blurb: 'A product site redesign built around a bold hero, clear steps and one strong call to action.', img: B + 'work/norma.jpg', tall: true, link: null },
  { id: 'sterling', cat: 'web', tag: 'Website · Live', title: 'The Sterling Couture', blurb: 'A luxury tailoring brand from Ghana: bespoke fittings and ready-to-wear, with an architectural feel.', img: B + 'work/sterling.jpg', tall: true, link: 'https://thesterlingcouture.com/', fallback: { bg: '#14213D', fg: '#F5E6C8', name: 'The Sterling Couture', sub: 'Bespoke tailoring' } },
  { id: 'reformers', cat: 'web', tag: 'Website · Live', title: 'Reformers Connect Global', blurb: 'A youth festival site: Rise. Build. Lead. Programme, speakers and registration.', img: B + 'work/reformers.jpg', tall: true, link: 'https://reformersconnectglobal.com/', fallback: { bg: '#313131', fg: '#FFC15A', name: 'Reformers Connect', sub: 'Rise. Build. Lead.' } },
  { id: 'selfdiscovery', cat: 'web', tag: 'Website · Live', title: 'Selfdiscoverywear', blurb: 'A faith-inspired clothing store: collections, bundles, cart and customer stories.', img: B + 'work/selfdiscovery-live.jpg', tall: true, link: 'https://www.selfdiscoverywear.com/' },
  { id: 'selfdiscovery-redesign', cat: 'product', tag: 'Product design', title: 'Selfdiscoverywear redesign', blurb: 'A redesign concept for the store homepage: bolder type, product-first hero and a faster path to checkout.', img: B + 'work/selfdiscovery.jpg', tall: true, link: null },
  { id: 'wsm', cat: 'web', tag: 'Website', title: 'Well of Salvation Ministries', blurb: 'A church website with services, live streams, sermons, gallery and events.', img: B + 'work/wsm.jpg', tall: true, link: null },
  { id: 'brand-labs', cat: 'brand', tag: 'Brand identity', title: 'Lencer Labs identity', blurb: 'Two interlocking L marks in indigo and coral, with type, colour and usage rules.', img: B + 'work/brand-lencerlabs.jpg', tall: true, link: null },
  { id: 'brand-lencerly', cat: 'brand', tag: 'Brand identity', title: 'Lencerly identity', blurb: 'Three overlapping circles for students, teachers and parents, with the gradient system.', img: B + 'work/brand-lencerly.jpg', tall: true, link: null },
]
export const CATS = [
  { key: 'product', slug: 'product-design', label: 'Product design' },
  { key: 'web', slug: 'websites', label: 'Websites' },
  { key: 'brand', slug: 'brand', label: 'Brand' },
]

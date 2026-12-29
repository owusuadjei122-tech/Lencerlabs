# Lencer Labs website

The company website for **Lencer Labs**, a software studio made in Ghana, and the home of its products (Lencerly and more).

Stack: **React + Vite + React Router**. Plain CSS, no UI framework. Tested with Node 22, Vite 8, React 19.

## Run it

```bash
npm install
cp .env.example .env     # optional
npm run dev              # http://localhost:5173
npm run build            # outputs to dist/
npm run preview          # serve the production build locally
```

## Pages and routes

| Route | Page |
|---|---|
| `/` | Home: animated hero, trusted-by strip, services, products, work preview (with filters), process, principles, about, contact form |
| `/work` | All work: Product design, Websites, Brand |
| `/work/product-design`, `/work/websites`, `/work/brand` | The Work page, scrolled to that section |
| `/privacy`, `/terms` | Legal pages (templates, see below) |
| anything else | 404 page |

On the home page, the **All / Product design / Websites / Brand** chips filter the work cards, and each card opens its section on `/work`. On phones the hero switches to a one-column layout with a hamburger menu.

## Project structure

```
src/
├── main.jsx · App.jsx            entry and routes
├── config.js                     email, Lencerly URL, company details
├── styles.css                    all styling
├── usePageMeta.js                sets the page title and description per page
├── components/
│   ├── A.jsx                     the link component (routes, #anchors, external)
│   ├── ScrollManager.jsx         scroll to #anchor or top on navigation
│   ├── Defs.jsx                  shared SVG gradients and logo symbols
│   ├── Announcement.jsx · Nav.jsx · Footer.jsx
│   ├── Hero.jsx                  the Orbit hero + mobile menu
│   ├── TrustedBy.jsx             animated logo strip (LOGOS array)
│   ├── Services.jsx · Products.jsx · Process.jsx · Principles.jsx · About.jsx
│   ├── WorkPreview.jsx           home work grid with filters
│   ├── WorkHero.jsx · WorkSections.jsx   /work page
│   └── ContactCta.jsx            contact form
└── pages/ Home · Work · Privacy · Terms · NotFound
```

## Configure

`src/config.js` reads optional environment variables:

| Variable | Default |
|---|---|
| `VITE_SUPPORT_EMAIL` | `hello@lencerlabs.com` |
| `VITE_LENCERLY_URL` | `https://lencerly.vercel.app/` |

Also edit `COMPANY` in `src/config.js` (registration number and address) so the legal pages are complete.

## Deploy on Vercel

1. Push this folder to its own GitHub repository.
2. In Vercel: **Add New > Project**, import it. Framework preset: **Vite**. Build command `npm run build`, output `dist`.
3. Add the environment variables above if you changed them.
4. Attach your domain under **Settings > Domains**.

`vercel.json` already contains the rewrite that makes direct links such as `/work` and `/privacy` work, plus basic security headers.

## Replace before launch (search the code for `TODO`)

- **Trusted by**: `TrustedBy.jsx` has placeholder logos (Lencer Labs, We Make Space, Open Mind Africa, "Logoipsum"). Add the real logo files and make sure the claim is true.
- **Contact form**: it opens the visitor's email app with their details filled in. For a proper inbox of enquiries, connect `ContactCta.jsx` to a form service (for example Formspree) or your own API.
- **Footer social icons** are not linked yet.
- **Work case studies**: "View case study" links are placeholders. Add case-study pages when you have them.
- **Legal pages are templates, not legal advice.** Have a Ghanaian lawyer review `Privacy.jsx` and `Terms.jsx`, add your registered details, and check your registration with the Data Protection Commission.
- **Illustrations** are drawn placeholders (services, work, team avatars). Swap in real photography when you have it.
- **"1 product live / 6 services"** style claims should stay true as you grow.

## Notes

- Animations (orbiting chips, 3D logo, logo strip) are pure CSS and stop for visitors who prefer reduced motion.
- The site renders in the browser, like most Vite apps. Google handles that, but for the strongest SEO you can pre-render pages at build time (for example with `vite-react-ssg`) once content is final.
- To use the same stack as Lencerly: both are React + Vite. You can later share the design tokens between the two projects.

## What changed in this version

- **Hero**: every icon is now live. Search opens a quick-jump box, the arrow scrolls to the next section, the orbiting chips, colour dots and social icons are links. A sun/moon button switches **dark mode** (it remembers the choice and follows the phone or computer setting the first time).
- **Trusted by**: two rows of logos moving in opposite directions. The companies are **made-up placeholders** (`src/components/TrustedBy.jsx`). Replace them with real clients before launch.
- **Products**: the real Lencerly dashboard (light and dark, cross-fading) replaces the mock-up.
- **How we work**: a four-row ledger (Discover, Design, Build, Ship & support) under "Four steps. No surprises." Hover or click a row to open it. The week timings are examples, so edit them in `src/components/Process.jsx`.
- **Services**: cards that spring in one by one, with floating illustrations. The old idea-to-launch strip is gone.
- **Work**: two rows of cards that glide across the screen (pause on hover). Cards show a browser frame and scroll the full page on hover. `/work` has a full-size viewer. All items live in `src/data/work.js`.
- **Live sites**: Sterling Couture, Reformers Connect and Selfdiscoverywear use your real homepage screenshots and link to the live sites. The Selfdiscoverywear redesign is listed under Product design with no link. `scripts/capture-sites.mjs` is optional now.
- Images are in `public/work/`. Replace social links in `src/config.js`.

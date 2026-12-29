// Saves real screenshots of the live client sites into public/work/.
// Run once on your own computer (needs internet):
//   npm i -D playwright && npx playwright install chromium && node scripts/capture-sites.mjs
import { chromium } from 'playwright'

const SITES = [
  { file: 'sterling', url: 'https://thesterlingcouture.com/' },
  { file: 'reformers', url: 'https://reformersconnectglobal.com/' },
  { file: 'selfdiscovery', url: 'https://www.selfdiscoverywear.com/' },
]

const browser = await chromium.launch()
for (const s of SITES) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
  await page.goto(s.url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {})
  // scroll once so lazy images and reveal animations load
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)) } window.scrollTo(0, 0) })
  await page.waitForTimeout(800)
  await page.screenshot({ path: `public/work/${s.file}.jpg`, type: 'jpeg', quality: 80, fullPage: true })
  console.log('saved', s.file)
  await page.close()
}
await browser.close()

// Full-page screenshots, cut into slices, at mobile and desktop widths in both themes.
// Usage: npm run screenshot -- [label] [url]   (needs `npm run dev` running)
import { chromium } from '@playwright/test'

const label = process.argv[2] ?? 'current'
const url = process.argv[3] ?? 'http://localhost:3000'
const outDir = `screenshots/${label}`
const SLICE = 1600 // px of page height per image

const browser = await chromium.launch()
for (const width of [375, 1280]) {
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width, height: 800 }, colorScheme: theme })
    await page.goto(url, { waitUntil: 'networkidle' })

    // Sections stay at opacity 0 until scrolled into view (SectionWrapper), so scroll through first
    const height = await page.evaluate(() => document.body.scrollHeight)
    for (let y = 0; y < height; y += 400) {
      await page.evaluate((top) => window.scrollTo(0, top), y)
      await page.waitForTimeout(100)
    }
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(800) // let the 0.7s fade-in transitions finish

    // Slices instead of one tall image, so each stays legible when viewed
    const fullHeight = await page.evaluate(() => document.body.scrollHeight)
    for (let y = 0, i = 1; y < fullHeight; y += SLICE, i++) {
      const file = `${outDir}/${width}-${theme}-${String(i).padStart(2, '0')}.png`
      const clip = { x: 0, y, width, height: Math.min(SLICE, fullHeight - y) }
      await page.screenshot({ path: file, fullPage: true, clip })
      console.log(file)
    }
    await page.close()
  }
}
await browser.close()

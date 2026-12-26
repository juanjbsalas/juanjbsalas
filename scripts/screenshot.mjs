// Screenshots of every screen of the page, at mobile and desktop widths in both themes.
// Usage: npm run screenshot -- [label] [url]   (needs `npm run dev` running)
import { chromium } from '@playwright/test'

const label = process.argv[2] ?? 'current'
const url = process.argv[3] ?? 'http://localhost:3000'
const outDir = `screenshots/${label}`
const HEIGHT = 800

async function capture(browser, width, theme) {
  const page = await browser.newPage({ viewport: { width, height: HEIGHT }, colorScheme: theme })
  await page.goto(url, { waitUntil: 'load' })

  // One screen at a time, because the fixed background is only drawn once in a full-page image
  const height = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0, i = 1; y < height; y += HEIGHT, i++) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
    await page.waitForTimeout(500) // let lazy images load
    const file = `${outDir}/${width}-${theme}-${String(i).padStart(2, '0')}.png`
    await page.screenshot({ path: file })
    console.log(file)
  }
  await page.close()
}

const browser = await chromium.launch()
await Promise.all(
  [375, 1280].flatMap((width) => ['light', 'dark'].map((theme) => capture(browser, width, theme)))
)
await browser.close()

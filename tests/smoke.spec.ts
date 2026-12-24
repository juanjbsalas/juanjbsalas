import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const PAGES = [
  { path: '/', status: 200 },
  { path: '/does-not-exist/', status: 404 },
]
// Must match SECTION_IDS in components/Navbar.tsx
const SECTION_IDS = ['home', 'experience', 'projects', 'education', 'about', 'contact']
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} theme`, () => {
    test.use({ colorScheme })

    for (const { path, status } of PAGES) {
      test(path, async ({ page, baseURL }) => {
        const documentUrl = new URL(path, baseURL).href
        // Chromium also logs the expected 404 of the missing page itself as a console error
        const isExpected404 = (url: string) => status === 404 && url === documentUrl
        const errors: string[] = []
        const failedRequests: string[] = []
        page.on('pageerror', (error) => errors.push(error.message))
        page.on('console', (message) => {
          if (message.type() === 'error' && !isExpected404(message.location().url)) {
            errors.push(`${message.text()} ${message.location().url}`)
          }
        })
        page.on('response', (response) => {
          const url = response.url()
          if (response.status() < 400 || !url.startsWith(`${baseURL}/`) || isExpected404(url)) return
          failedRequests.push(`${response.status()} ${url}`)
        })

        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(status)

        // Sections stay at opacity 0 until scrolled into view (SectionWrapper)
        const height = await page.evaluate(() => document.body.scrollHeight)
        for (let y = 0; y < height; y += 400) {
          await page.evaluate((top) => window.scrollTo(0, top), y)
          await page.waitForTimeout(100)
        }
        await page.waitForTimeout(800)
        // axe skips invisible content, so a section that never faded in would pass unchecked
        await expect(page.locator('.section-hidden:not(.section-visible)')).toHaveCount(0)

        expect(errors).toEqual([])
        expect(failedRequests).toEqual([])

        if (path === '/') {
          for (const id of SECTION_IDS) {
            await expect(page.locator(`#${id}`)).toHaveCount(1)
          }
          const brokenAnchors = await page.$$eval('a[href^="#"]', (links) =>
            links
              .map((link) => link.getAttribute('href')!)
              .filter((href) => !document.getElementById(href.slice(1)))
          )
          expect(brokenAnchors).toEqual([])
        }

        const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()
        expect(
          violations.map(({ id, nodes }) => ({ id, targets: nodes.map((n) => n.target.join(' ')) }))
        ).toEqual([])
      })
    }
  })
}

# Portfolio: Next Steps

Improvements still to do on juansalas.dev, most important first.

## Check before or right after deploying

- [ ] **Replace the bus accessibility report before pushing.** Overwrite `public/papers/spartanburg-bus-accessibility.pdf` with a corrected export and keep the file name. The cover says "Bus Sytem" and "December 27, 2026" (should be May 2024), and the walking-distance formula gives 965 m where 1.21 m/s × 15 min is 1,089 m.
- [ ] **Name the community partner on the bus accessibility page.** Find out who brought the problem to MATH 320 and who Elizabeth Jordan and Michael Long (map credits) are, then update the "Why it matters" and "Team and credits" sections of `app/projects/spartanburg-bus-accessibility/page.tsx`.
- [x] **Push `main` to deploy the company logos**, together with the next round of changes. Until then they're only committed locally.
- [x] **Confirm the BMW and American Express numbers are OK to publish.** The Experience section now lists $150K+ projected savings (BMW) and $1.5M saved on the Devin AI contract (Amex). Some companies don't allow internal figures on public sites. If unsure, swap them for the result without the dollar amount.
- [ ] **Enforce HTTPS.** In the GitHub repo, go to Settings → Pages and tick *Enforce HTTPS* once the certificate is issued.
- [ ] **Test the link preview.** Paste `https://juansalas.dev` into [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) and check that the preview image shows.
- [ ] **Check the Planora card.** It now links to the Planora repo and https://planora-fawn.vercel.app (it used to point to Global Voyage). Make sure the description and tech tags (HTML, Tailwind CSS, JavaScript) match that version.
- [ ] **Add a Smart Koozie repo link** if the code is public. Add a `githubUrl` to the Smart Koozie project in `components/sections/Projects.tsx`.
- [ ] **Update the local git remote** (optional, it works through a redirect today):
  `git remote set-url origin https://github.com/juanjbsalas/juanjbsalas.git`

## Content

- [ ] **Write one in-depth project page** for InvoiceXchange or EstateWatch. Cover the problem, how it's built (architecture), one hard tradeoff, and what you'd change. This shows engineering judgment better than any project card.
- [ ] **Refresh the About Me text.** It says you're focused on EstateWatch; update it when that changes.

## Engineering polish

- [x] **Get mobile Lighthouse performance to 90+.** Audit of the live site on 2026-12-24: mobile performance 64–85 (median 82), desktop 97–99, accessibility 98, best practices and SEO 100. The largest content takes 4.3–4.8 s to appear on mobile. Re-run after the next two items.
- [x] **Resize and compress images** in `public/images/` (Lighthouse estimates 1.7 MB saved on mobile, 4.3 MB on desktop): `invoicexchange/img1.png` (1.8 MB), `smartkoozie/poster.png` (570 KB), `montes-electic-logo.png` (500 KB), and the Winthrop, Georgia Tech, American Express and Wofford logos (150–250 KB each, shown as small icons).
- [x] **Shrink the camo background images** in `public/images/camo/`. On mobile, the slowest large element to appear is one of these shapes.
- [x] **Fix the skipped heading level.** Make "Currently Building" in `components/sections/CurrentlyBuilding.tsx` an `h2`, so the project names under it don't jump from `h1` to `h3`.
- [ ] **Add Cloudflare Web Analytics** (free, no cookie banner). In Cloudflare go to Analytics & Logs → Web Analytics, add juansalas.dev, and paste the script tag into `app/layout.tsx`.
- [x] **Run lint in CI.** Add `- run: npm run lint` before `npm run build` in `.github/workflows/deploy.yml` so mistakes fail the build instead of going live. (covered: `next build` lints and fails on errors)
- [ ] **Optional: turn on Cloudflare's proxy.** Once HTTPS works, you can turn the orange clouds back on in Cloudflare DNS. If you do, set SSL/TLS mode to **Full** (not Flexible, which causes a redirect loop). This would also let you cache images for longer, which Lighthouse flags and GitHub Pages can't change.

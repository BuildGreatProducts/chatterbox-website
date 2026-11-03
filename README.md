# Chatterbox website

The marketing site for the Chatterbox iPhone app (`../toddler-talk`): a landing page, the privacy policy and the terms of use. Next.js 16 (App Router) with Tailwind CSS 4. Every page is static.

- Design canvas: https://claude.ai/artifact/JND9yJNgDYtj1Gpz4ks37P

## Run it

```bash
npm install
npm run dev
```

## Layout

| Path | What's there |
| --- | --- |
| `src/app/page.tsx` | The landing page |
| `src/app/privacy/page.tsx` | Privacy policy |
| `src/app/terms/page.tsx` | Terms of use |
| `src/lib/site.ts` | Company details, contact emails, App Store link and prices, in one place |
| `src/components/Pal.tsx` | The four Shape Pals, drawn from the app's artwork |
| `src/components/LegalPage.tsx` | The shared layout for the privacy policy and terms |
| `src/app/globals.css` | The app's palette (Sunny, Cobalt, Tangerine, Leaf, Bubble, Ink) |

Fonts are Unbounded and Figtree, as in the app, served from this site by `next/font`, so visitors' browsers never call Google. The site sets no cookies and runs no analytics, as the privacy policy says.

## Before launch

- Fill in the bracketed values in `src/lib/site.ts`: company name and address, support and privacy emails, the App Store link, and the "last updated" date.
- In `src/app/privacy/page.tsx`, confirm the data regions for Clerk, Convex and RevenueCat (bracketed in the table) and the analytics retention period.
- In `src/app/terms/page.tsx`, confirm the governing law, currently `[England and Wales]`.
- Swap the App Store buttons for Apple's official "Download on the App Store" badge.
- Have someone qualified review the privacy policy and terms.
- Once deployed, set `PRIVACY_URL` (and, if you like, `TERMS_URL`) in `../toddler-talk/Config/Base.xcconfig` to the live `/privacy` and `/terms` pages.

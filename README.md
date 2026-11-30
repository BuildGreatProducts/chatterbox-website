# Chatterbox website

The marketing site for the Chatterbox iPhone app (`../toddler-talk`): a landing page, the privacy policy, the terms of use, the page a shared chat opens on, and gifts. Next.js 16 (App Router) with Tailwind CSS 4. Every page is static except shared chats and gifts, which read Convex on each visit.

- Design canvas: https://claude.ai/artifact/JND9yJNgDYtj1Gpz4ks37P

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment

Set these in `.env.local`, and in the Vercel project for production:

- `NEXT_PUBLIC_CONVEX_URL`, `NEXT_PUBLIC_CONVEX_SITE_URL`: the Convex deployment shares are read from. Production for getchatterbox.app; the dev deployment locally if you want to test with dev shares.
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: Clerk's publishable key, for signing in to claim a gift. `pk_live_…` (the app's Release key) in production, the dev instance's `pk_test_…` locally. Production Clerk only works on getchatterbox.app.
- `NEXT_PUBLIC_GIFTS`: `on` once Stripe and RevenueCat are set up in Convex (see `../toddler-talk/README.md`, Gifts). Until then `/gift` is a 404 and the gift card under shared chats is hidden.

## Layout

| Path | What's there |
| --- | --- |
| `src/app/page.tsx` | The landing page |
| `src/app/privacy/page.tsx` | Privacy policy |
| `src/app/terms/page.tsx` | Terms of use |
| `src/app/l/[token]/page.tsx` | A chat a parent shared from the app: player, love sent back, and the app and gift invites |
| `src/app/l/[token]/opengraph-image.tsx` | The picture on a shared chat's link card in Messages and WhatsApp |
| `src/app/gift/page.tsx` | Buying a year as a gift: who it's for and from, then Stripe Checkout |
| `src/app/gift/thanks/page.tsx` | Where Stripe returns the buyer: the gift's link to send |
| `src/app/g/[code]/page.tsx` | A gift's link: sign in (Clerk) and claim the year. `src/app/g/page.tsx` takes a code typed from a card |
| `src/app/pals.png/route.tsx` | The four pals as a picture, for Clerk's sign-in box. `pals-on-bubble.png` is the one the gift email carries |
| `src/lib/gifts.ts` | Reads gifts from Convex (`../toddler-talk/convex/gifts.ts`) |
| `src/lib/shares.ts` | Reads a shared chat from Convex (`shares:view` in `../toddler-talk/convex/shares.ts`) |
| `src/lib/site.ts` | Company details, contact emails, App Store link and prices, in one place |
| `src/components/Pal.tsx` | The four Shape Pals, drawn from the app's artwork |
| `src/components/LegalPage.tsx` | The shared layout for the privacy policy and terms |
| `src/app/globals.css` | The app's palette (Sunny, Cobalt, Tangerine, Leaf, Bubble, Ink) |

Fonts are Unbounded and Figtree, as in the app, served from this site by `next/font`, so visitors' browsers never call Google. The site runs no analytics, as the privacy policy says. Only a gift's claim page sets cookies: Clerk's sign-in session.

## Before launch

- Fill in the App Store link in `src/lib/site.ts` once the app is on the App Store. Until then the "Get Chatterbox on iPhone" buttons, including the one after claiming a gift, lead nowhere. Update "last updated" there whenever the policies change.
- In `src/app/privacy/page.tsx`, confirm the data regions for Clerk, Convex and RevenueCat (bracketed in the table) and the analytics retention period.
- In `src/app/terms/page.tsx`, confirm the governing law, currently `[England and Wales]`.
- Swap the App Store buttons for Apple's official "Download on the App Store" badge.
- Have someone qualified review the privacy policy and terms.
- Once deployed, set `PRIVACY_URL` (and, if you like, `TERMS_URL`) in `../toddler-talk/Config/Base.xcconfig` to the live `/privacy` and `/terms` pages.

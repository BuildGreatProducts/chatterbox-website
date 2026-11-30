// Details the site repeats in several places. The App Store link is still to be filled in, once the
// app is on the App Store.

export const site = {
  name: "Chatterbox",
  tagline: "A daily question for your child, recorded and kept.",
  description:
    "One little question a day for your 2 to 6 year old. Ask it, record their answer, and keep their voice as they grow up.",
  appStoreUrl: "https://apps.apple.com/app/[APP-ID]",
  supportEmail: "help@buildgreatproducts.com",
  privacyEmail: "help@buildgreatproducts.com",
  companyName: "Telescope Ltd",
  companyAddress: "12 New Road, Romsey, SO51 7LN",
  /** Shown as "Last updated" on the privacy policy and terms. */
  legalUpdated: "30 November 2026",
  copyrightYear: 2026,
} as const;

/** The two Chatterbox Plus plans, as sold in the App Store (US prices). */
export const plans = {
  yearly: { price: "$39.99", perWeek: "$0.77" },
  weekly: { price: "$4.99" },
} as const;

// Details the site repeats in several places. The bracketed values are still to be filled in.

export const site = {
  name: "Chatterbox",
  tagline: "A daily question for your child, recorded and kept.",
  description:
    "One little question a day for your 2 to 6 year old. Ask it, record their answer, and keep their voice as they grow up.",
  appStoreUrl: "https://apps.apple.com/app/[APP-ID]",
  supportEmail: "[SUPPORT EMAIL]",
  privacyEmail: "[PRIVACY EMAIL]",
  companyName: "[COMPANY NAME]",
  companyAddress: "[REGISTERED ADDRESS]",
  /** Shown as "Last updated" on the privacy policy and terms. */
  legalUpdated: "[DATE]",
  copyrightYear: 2026,
} as const;

/** The two Chatterbox Plus plans, as sold in the App Store (US prices). */
export const plans = {
  yearly: { price: "$39.99", perWeek: "$0.77" },
  weekly: { price: "$4.99" },
} as const;

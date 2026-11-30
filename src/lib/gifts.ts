import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import { connection } from "next/server";
import { convexUrl } from "@/lib/shares";
import { site } from "@/lib/site";

// A year of Chatterbox as a gift, as ../toddler-talk/convex/gifts.ts sells and claims it. Bought on
// /gift, sent as /g/<code>, claimed there by signing in. Nothing is bought or unlocked in the app.

/** The claim page's view of a gift. `mine` and `until` are only for whoever claimed it. */
export type GiftPreview = {
  code: string;
  toName: string;
  fromName: string;
  message?: string;
  status: "ready" | "claimed" | "refunded";
  mine: boolean;
  until?: number;
};

/** The thank-you page's view: the link to send. */
export type BoughtGift = {
  code: string;
  url: string;
  toName: string;
  fromName: string;
  message?: string;
  claimed: boolean;
};

/** Gifts go on sale once Stripe and RevenueCat are set up. Until then /gift is a 404 and the card is hidden. */
export const giftsLive = process.env.NEXT_PUBLIC_GIFTS === "on";
export const giftUrl = giftsLive ? "/gift" : null;

export const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "";

function convex() {
  if (!convexUrl) throw new Error("NEXT_PUBLIC_CONVEX_URL isn't set");
  return new ConvexHttpClient(convexUrl);
}

/** Null for a code that was never made. Read at request time: it may have just been claimed. */
export async function giftPreview(code: string): Promise<GiftPreview | null> {
  await connection();
  return await convex().query(anyApi.gifts.preview, { code });
}

/** Null while Stripe is still taking the payment. */
export async function boughtGift(sessionId: string): Promise<BoughtGift | null> {
  await connection();
  return await convex().action(anyApi.gifts.fromSession, { sessionId });
}

/** The App Store listing, tagged ct=gift so App Analytics counts installs from gifts. */
export function appStoreFromGift(): string {
  if (site.appStoreUrl.includes("[")) return site.appStoreUrl;
  const url = new URL(site.appStoreUrl);
  url.searchParams.set("ct", "gift");
  url.searchParams.set("mt", "8");
  return url.toString();
}

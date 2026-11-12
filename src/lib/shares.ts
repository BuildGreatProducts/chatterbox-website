import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import { connection } from "next/server";
import type { PalName } from "@/components/Pal";
import { site } from "@/lib/site";

// A chat a parent shared from the app (flow 6), as ../toddler-talk/convex/shares.ts `view` returns it.
// The link's token is the only key: no account, no cookies.

export type SharedChat = {
  childName?: string;
  ageYears: number;
  pal: PalName;
  questionText: string;
  questionType: "feelings" | "imagination" | "myDay" | "bigWonders";
  recordedAt: number;
  durationMs: number;
  levels: number[];
  recipient: string;
  sender?: string;
};

export const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL ?? "";
const convexSiteUrl = process.env.NEXT_PUBLIC_CONVEX_SITE_URL ?? "";

/** Null once the link is stopped, the chat is deleted, or the token was never real. */
export async function sharedChat(token: string): Promise<SharedChat | null> {
  if (!convexUrl) {
    throw new Error("NEXT_PUBLIC_CONVEX_URL isn't set");
  }
  // Always at request time, never prerendered: the share may have been stopped since.
  await connection();
  return await new ConvexHttpClient(convexUrl).query(anyApi.shares.view, { token });
}

/** Served by Convex, which checks the link is still live on every request. */
export function audioUrl(token: string): string {
  return `${convexSiteUrl}/share/${encodeURIComponent(token)}/audio`;
}

/** "Milo, age 3", or "A little one, age 3" when the parent hid the name. */
export function childLine(chat: SharedChat): string {
  return `${chat.childName ?? "A little one"}, age ${chat.ageYears}`;
}

/** The App Store listing, tagged ct=share so App Store Connect's App Analytics counts installs from shares. */
export function appStoreFromShare(): string {
  if (site.appStoreUrl.includes("[")) return site.appStoreUrl;
  const url = new URL(site.appStoreUrl);
  url.searchParams.set("ct", "share");
  url.searchParams.set("mt", "8");
  return url.toString();
}

/** RevenueCat's Web Purchase Link for a gift year. The gift card is hidden until it's set. */
export const giftUrl = process.env.NEXT_PUBLIC_GIFT_URL || null;

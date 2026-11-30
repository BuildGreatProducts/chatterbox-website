import type { Metadata } from "next";
import { Suspense } from "react";
import { SlimHeader } from "@/components/SlimHeader";
import { boughtGift } from "@/lib/gifts";
import { GiftReady, StillPaying } from "./GiftReady";

// Where Stripe sends the buyer after paying: /gift/thanks?session_id=cs_... The session id is the key,
// so this page shows only the gift's link and names, never the buyer's details.

export const metadata: Metadata = {
  title: "Your gift is ready",
  robots: { index: false, follow: false },
};

export default function ThanksPage({ searchParams }: PageProps<"/gift/thanks">) {
  return (
    <main className="mx-auto flex w-full max-w-120 flex-col gap-3 px-4 pt-2 pb-12">
      <SlimHeader />
      <Suspense fallback={<div className="h-96 rounded-[36px] bg-paper/60" aria-label="Wrapping your gift" />}>
        <Gift searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Gift({ searchParams }: { searchParams: PageProps<"/gift/thanks">["searchParams"] }) {
  const { session_id } = await searchParams;
  const sessionId = typeof session_id === "string" ? session_id : "";
  let gift = null;
  try {
    gift = sessionId ? await boughtGift(sessionId) : null;
  } catch {
    // Stripe or Convex didn't answer. Treated as still going through, which retries.
  }
  return gift ? <GiftReady gift={gift} /> : <StillPaying hasSession={sessionId.length > 0} />;
}

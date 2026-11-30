import type { Metadata } from "next";
import { Suspense } from "react";
import { Pal } from "@/components/Pal";
import { SlimHeader } from "@/components/SlimHeader";
import { clerkPublishableKey, giftPreview } from "@/lib/gifts";
import { convexUrl } from "@/lib/shares";
import { Claim } from "./Claim";

// A gift's link: getchatterbox.app/g/7K3M-QX9P-A2BC. Anyone with it sees who it's from; claiming it
// needs a sign-in, with the same account the app uses, so the year lands on the right plan.

export async function generateMetadata({ params }: PageProps<"/g/[code]">): Promise<Metadata> {
  const { code } = await params;
  const gift = await giftPreview(code).catch(() => null);
  const robots = { index: false, follow: false };
  if (gift === null) return { title: "Gift not found", robots };
  const title = `${gift.fromName} gave you a year of Chatterbox`;
  const description = "One little question a day for your little one, and every answer kept. Open it to claim your year.";
  return {
    title: { absolute: title },
    description,
    robots,
    openGraph: { title, description, siteName: "Chatterbox", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function GiftLinkPage({ params }: PageProps<"/g/[code]">) {
  return (
    <main className="mx-auto flex w-full max-w-120 flex-col gap-3 px-4 pt-2 pb-12">
      <SlimHeader />
      <Suspense fallback={<div className="h-110 rounded-[36px] bg-paper/60" aria-label="Opening the gift" />}>
        <Gift params={params} />
      </Suspense>
    </main>
  );
}

async function Gift({ params }: { params: PageProps<"/g/[code]">["params"] }) {
  const { code } = await params;
  const gift = await giftPreview(code);
  if (gift === null) {
    return (
      <section className="flex flex-col gap-3 rounded-[36px] bg-paper px-5.5 py-6">
        <h1 className="font-display text-[26px] leading-[1.12] font-extrabold tracking-tight">We couldn’t find that gift</h1>
        <p>Check the link, or the code if you typed it. It looks like 7K3M-QX9P-A2BC.</p>
      </section>
    );
  }

  return (
    <>
      <section className="flex flex-col gap-4 rounded-[36px] bg-bubble px-5.5 pt-6 pb-5.5">
        <div className="flex items-end gap-1.5" aria-hidden="true">
          <Pal pal="bloop" showsLegs={false} bounces className="w-12" />
          <Pal pal="tri" showsLegs={false} bounces hopDelay="-0.35s" className="w-10" />
          <Pal pal="squish" showsLegs={false} bounces hopDelay="-0.7s" className="w-11" />
          <Pal pal="arch" bodyColor="#ffd23f" showsLegs={false} bounces hopDelay="-1.05s" className="w-11" />
        </div>
        <p className="text-sm font-extrabold">A gift from {gift.fromName}</p>
        <h1 className="font-display text-[30px] leading-[1.08] font-extrabold tracking-tight">
          {gift.toName}, here’s a year of Chatterbox
        </h1>
        {gift.message && (
          <blockquote className="rounded-[24px] bg-paper px-4.5 py-3.5 text-[17px] whitespace-pre-line">
            “{gift.message}”
            <span className="mt-1 block text-sm font-extrabold">{gift.fromName}</span>
          </blockquote>
        )}
        <p className="text-[17px]">
          A new question every day for your 2 to 6 year old. Ask it, record their answer, and keep their voice as they
          grow up.
        </p>
      </section>

      <Claim code={code} initial={gift} convexUrl={convexUrl} clerkPublishableKey={clerkPublishableKey} />
    </>
  );
}

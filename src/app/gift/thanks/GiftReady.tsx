"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Pal } from "@/components/Pal";
import type { BoughtGift } from "@/lib/gifts";

/** The gift's link, with the ways to send it. */
export function GiftReady({ gift }: { gift: BoughtGift }) {
  const [copied, setCopied] = useState(false);
  const message = `${gift.toName}, here’s a year of Chatterbox from ${gift.fromName}.`;

  async function share() {
    try {
      await navigator.share({ title: "A gift from " + gift.fromName, text: message, url: gift.url });
    } catch {
      // Closed the share sheet, or the browser has none: copying still works.
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(gift.url);
    setCopied(true);
  }

  return (
    <>
      <section className="flex flex-col gap-4 rounded-[36px] bg-leaf px-5.5 pt-6 pb-5.5 text-paper">
        <div className="flex items-end gap-1.5" aria-hidden="true">
          <Pal pal="bloop" bodyColor="#ffd23f" showsLegs={false} mood="wow" className="w-12" />
          <Pal pal="arch" showsLegs={false} className="w-11" />
        </div>
        <h1 className="font-display text-[28px] leading-[1.1] font-extrabold tracking-tight">
          {gift.toName}’s gift is ready
        </h1>
        <p className="text-[17px]">
          Send them this link. They open it, sign in, and their year of Chatterbox starts. We’ve emailed it to you too.
        </p>
      </section>

      <section className="flex flex-col gap-3 rounded-[36px] bg-paper px-5.5 pt-5.5 pb-5">
        <p className="text-sm font-extrabold">Their link</p>
        <p className="rounded-[22px] bg-sunny/30 px-4 py-3.5 font-bold break-all">{gift.url}</p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={share}
            className="flex h-13 items-center justify-center rounded-full bg-ink font-extrabold text-paper hover:bg-cobalt"
          >
            Send it
          </button>
          <button
            type="button"
            onClick={copy}
            className="flex h-13 items-center justify-center rounded-full border-2 border-ink font-extrabold hover:bg-sunny"
          >
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
        <a
          href={`/g/${gift.code}/card`}
          target="_blank"
          className="flex h-13 items-center justify-center rounded-full border-2 border-ink font-extrabold hover:bg-sunny"
        >
          Print a card to give
        </a>
        <p className="text-sm">
          Writing it in a card of your own? The code is{" "}
          <strong className="font-extrabold whitespace-nowrap">{gift.code}</strong>, at getchatterbox.app/g.
        </p>
        {gift.claimed && <p className="font-bold text-leaf">{gift.toName} has claimed it already.</p>}
      </section>
    </>
  );
}

const TRIES = 10;

/** Stripe can take a few seconds to confirm. Checks again every few seconds, then says what's next. */
export function StillPaying({ hasSession }: { hasSession: boolean }) {
  const router = useRouter();
  const [tries, setTries] = useState(0);
  const waiting = hasSession && tries < TRIES;

  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => {
      setTries((count) => count + 1);
      router.refresh();
    }, 3000);
    return () => clearTimeout(timer);
  }, [waiting, tries, router]);

  return (
    <section className="flex flex-col gap-3 rounded-[36px] bg-paper px-5.5 py-6" aria-live="polite">
      <h1 className="font-display text-[26px] leading-[1.12] font-extrabold tracking-tight">
        {waiting ? "Wrapping your gift…" : hasSession ? "Your payment is still going through" : "No gift here"}
      </h1>
      <p>
        {waiting
          ? "This takes a few seconds."
          : hasSession
            ? "We’ll email you the gift’s link as soon as it has. You can close this page."
            : "This page shows a gift after you’ve paid for it."}
      </p>
    </section>
  );
}

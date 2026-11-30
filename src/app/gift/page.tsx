import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pal } from "@/components/Pal";
import { SlimHeader } from "@/components/SlimHeader";
import { giftsLive } from "@/lib/gifts";
import { plans, site } from "@/lib/site";
import { GiftForm } from "./GiftForm";

// Buying a year of Chatterbox for another family. Reached from the gift card under a shared chat.

export const metadata: Metadata = {
  title: "Give Chatterbox as a gift",
  description: "A year of daily questions for a family with little ones. Pay once, and send them a link.",
};

const steps = [
  `You pay once: ${plans.yearly.price}, plus any tax where you live. It doesn’t renew.`,
  "You get a link to send them, in a message, an email or a card.",
  "They open it, sign in, and get the app. Their year starts when they claim it.",
];

export default function GiftPage() {
  if (!giftsLive) notFound();

  return (
    <main className="mx-auto flex w-full max-w-120 flex-col gap-3 px-4 pt-2 pb-12">
      <SlimHeader />

      <section className="flex flex-col gap-4 rounded-[36px] bg-bubble px-5.5 pt-6 pb-5.5">
        <div className="flex items-end gap-1.5" aria-hidden="true">
          <Pal pal="bloop" showsLegs={false} bounces className="w-12" />
          <Pal pal="tri" showsLegs={false} bounces hopDelay="-0.35s" className="w-10" />
          <Pal pal="squish" showsLegs={false} bounces hopDelay="-0.7s" className="w-11" />
        </div>
        <h1 className="font-display text-[30px] leading-[1.08] font-extrabold tracking-tight">Give a year of Chatterbox</h1>
        <p className="text-[17px]">
          For a family with little ones aged 2 to 6: a new question every day, and every answer recorded and kept.
        </p>
        <ol className="flex flex-col gap-2.5">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-ink text-sm font-extrabold text-paper">
                {index + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-[36px] bg-paper px-5.5 pt-6 pb-5.5">
        <GiftForm price={plans.yearly.price} />
      </section>

      <p className="px-4 text-center text-sm">
        Chatterbox is for iPhone, so check they have one. Gifts are sold through Onelink, Stripe’s payments service,
        which takes your payment and sends your receipt. Changed your mind before it’s claimed? Email{" "}
        <a href={`mailto:${site.supportEmail}`} className="font-bold underline">
          {site.supportEmail}
        </a>{" "}
        for a refund.
      </p>
    </main>
  );
}

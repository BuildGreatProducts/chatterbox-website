import type { Metadata } from "next";
import Link from "next/link";
import qrcode from "qrcode-generator";
import { Suspense } from "react";
import { Pal } from "@/components/Pal";
import { SlimHeader } from "@/components/SlimHeader";
import { giftPreview } from "@/lib/gifts";
import { site } from "@/lib/site";
import { PrintButton } from "./PrintButton";

// A gift's card to print and hand over: getchatterbox.app/g/7K3M-QX9P-A2BC/card. It shows what the
// gift's own page shows (the names and the note), with the code to type and a square to scan, so
// anyone with the link can see it and nothing more. One sheet of A4 or Letter; only the card prints.

export const metadata: Metadata = {
  title: "A card for your gift",
  robots: { index: false, follow: false },
};

export default function GiftCardPage({ params }: PageProps<"/g/[code]/card">) {
  return (
    <main className="mx-auto flex w-full max-w-160 flex-col gap-3 px-4 pt-2 pb-12 print:max-w-none print:p-0">
      <div className="print:hidden">
        <SlimHeader />
      </div>
      <Suspense fallback={<div className="h-110 rounded-[36px] bg-paper/60" aria-label="Making the card" />}>
        <Card params={params} />
      </Suspense>
    </main>
  );
}

async function Card({ params }: { params: PageProps<"/g/[code]/card">["params"] }) {
  const { code } = await params;
  const gift = await giftPreview(code);
  if (gift === null || gift.status === "refunded") {
    return (
      <section className="flex flex-col gap-3 rounded-[36px] bg-paper px-5.5 py-6">
        <h1 className="font-display text-[26px] leading-[1.12] font-extrabold tracking-tight">
          {gift === null ? "We couldn’t find that gift" : "This gift was refunded"}
        </h1>
        <p>{gift === null ? "Check the link. It ends with a code like 7K3M-QX9P-A2BC." : "So there’s no card to print."}</p>
      </section>
    );
  }
  const link = `${site.url}/g/${gift.code}`;

  return (
    <>
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-[36px] bg-paper px-5.5 py-5 print:hidden">
        <div>
          <h1 className="font-display text-[22px] leading-[1.12] font-extrabold tracking-tight">A card for {gift.toName}</h1>
          <p className="mt-1 text-[15px]">
            It prints on one sheet. {gift.status === "claimed" ? "This gift has been claimed already." : "The code works until it’s claimed."}
          </p>
        </div>
        <PrintButton />
      </section>

      <article className="print-colours flex break-inside-avoid flex-col gap-3 rounded-[44px] bg-sunny p-3 print:mx-auto print:w-[168mm]">
        <section className="flex flex-col gap-4 rounded-[36px] bg-bubble px-7 pt-7 pb-6.5">
          <div className="flex items-end gap-2" aria-hidden="true">
            <Pal pal="bloop" showsLegs={false} className="w-14" />
            <Pal pal="tri" showsLegs={false} mood="wow" className="w-12" />
            <Pal pal="squish" showsLegs={false} className="w-13" />
            <Pal pal="arch" bodyColor="#ffd23f" showsLegs={false} className="w-13" />
          </div>
          <p className="text-[15px] font-extrabold">A gift from {gift.fromName}</p>
          <h2 className="font-display text-[34px] leading-[1.06] font-extrabold tracking-tight">
            {gift.toName}, here’s a year of Chatterbox
          </h2>
          {gift.message && (
            <blockquote className="rounded-[24px] bg-paper px-5 py-4 text-[17px] whitespace-pre-line">
              “{gift.message}”<span className="mt-1 block text-sm font-extrabold">{gift.fromName}</span>
            </blockquote>
          )}
          <p className="text-[17px]">
            One little question a day for a 2 to 6 year old. Ask it, record the answer, and keep every one.
          </p>
        </section>

        <section className="flex items-center gap-6 rounded-[36px] bg-paper px-7 py-6.5">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <h3 className="font-display text-[20px] leading-[1.12] font-extrabold tracking-tight">How to open it</h3>
            <ol className="flex flex-col gap-2.5 text-[16px]">
              <Step number={1}>
                Scan the square with your iPhone’s camera. Or go to <strong className="font-extrabold">getchatterbox.app/g</strong> and
                type this code:
                <span className="mt-1.5 block font-display text-[19px] font-extrabold tracking-wide whitespace-nowrap">{gift.code}</span>
              </Step>
              <Step number={2}>Sign in with Apple or Google, and your year starts.</Step>
              <Step number={3}>Get Chatterbox on your iPhone and sign in the same way.</Step>
            </ol>
          </div>
          <Qr text={link} className="w-36 flex-none max-[460px]:hidden print:block" />
        </section>

        <p className="flex items-baseline justify-between gap-4 px-5 pt-0.5 pb-2 text-[13px] font-bold">
          <span className="font-display text-[15px] font-extrabold tracking-tight">chatterbox</span>
          <span className="text-right">For iPhone. It’s paid for, and nothing renews.</span>
        </p>
      </article>

      <p className="px-4 text-center text-sm print:hidden">
        Sending it instead?{" "}
        <Link href={`/g/${gift.code}`} className="font-bold underline">
          Here’s the gift’s page
        </Link>
        .
      </p>
    </>
  );
}

function Step({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-ink text-sm font-extrabold text-paper">
        {number}
      </span>
      <span className="min-w-0 pt-0.5">{children}</span>
    </li>
  );
}

/** The gift's link as a square to scan, drawn as one path so it prints sharp at any size. */
function Qr({ text, className }: { text: string; className?: string }) {
  const code = qrcode(0, "M");
  code.addData(text);
  code.make();
  const size = code.getModuleCount();
  let squares = "";
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      if (code.isDark(row, column)) squares += `M${column} ${row}h1v1h-1z`;
    }
  }
  // Scanners want a clear margin of four squares around the code.
  return (
    <svg viewBox={`-4 -4 ${size + 8} ${size + 8}`} role="img" aria-label="A square to scan, which opens the gift" shapeRendering="crispEdges" className={className}>
      <path d={squares} fill="#121212" />
    </svg>
  );
}

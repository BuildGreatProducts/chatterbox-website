"use client";

import { useActionState, useSyncExternalStore } from "react";
import { useFormStatus } from "react-dom";
import { site } from "@/lib/site";
import { type CheckoutState, startCheckout } from "./actions";

const field =
  "w-full rounded-[22px] border-2 border-ink/10 bg-sunny/25 px-5 text-[17px] outline-none placeholder:text-ink/45 focus:border-ink";

/** The label on the link that brought them here: /gift?ref=sarah. Read from the address, and kept nowhere on their device. */
function linkLabel(): string {
  const address = new URLSearchParams(window.location.search);
  return address.get("ref") ?? address.get("utm_source") ?? "";
}
const never = () => () => {};

/** Who it's for and from, then on to Stripe. Kept as typed if Convex says something's missing. */
export function GiftForm({ price }: { price: string }) {
  const [state, action] = useActionState<CheckoutState, FormData>(startCheckout, {});
  const channel = useSyncExternalStore(never, linkLabel, () => "");

  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="channel" value={channel} />
      <label className="flex flex-col gap-1.5">
        <span className="px-2 text-sm font-extrabold">Who’s it for?</span>
        <input
          name="toName"
          required
          maxLength={40}
          autoComplete="off"
          placeholder="Sam and Milo"
          defaultValue={state.values?.toName}
          className={`${field} h-13`}
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="px-2 text-sm font-extrabold">Who’s it from?</span>
        <input
          name="fromName"
          required
          maxLength={40}
          autoComplete="given-name"
          placeholder="Nana"
          defaultValue={state.values?.fromName}
          className={`${field} h-13`}
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="px-2 text-sm font-extrabold">
          A note <span className="font-bold text-ink/60">(optional)</span>
        </span>
        <textarea
          name="message"
          maxLength={280}
          rows={3}
          placeholder="Can’t wait to hear what they say!"
          defaultValue={state.values?.message}
          className={`${field} resize-none py-3.5`}
        />
      </label>

      {state.error && (
        <p role="alert" className="rounded-[22px] bg-tangerine/15 px-4 py-3 font-bold">
          {state.error}
        </p>
      )}

      <ul className="flex flex-col gap-1.5 rounded-[22px] bg-sunny/25 px-5 py-3.5 text-[15px]">
        <li>
          <strong className="font-extrabold">Do they have an iPhone?</strong> Chatterbox is an iPhone app, so check
          before you pay.
        </li>
        <li>
          <strong className="font-extrabold">Full refund until {site.giftRefundUntil}</strong> if it hasn’t been
          claimed.
        </li>
      </ul>

      <Pay price={price} />
      <p className="text-center text-sm">Have a discount code? Add it on the payment page.</p>
    </form>
  );
}

function Pay({ price }: { price: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-1 flex h-14 items-center justify-center rounded-full bg-ink text-[17px] font-extrabold text-paper hover:bg-cobalt disabled:opacity-60"
    >
      {pending ? "Opening the payment page…" : `Continue to payment · ${price} + tax`}
    </button>
  );
}

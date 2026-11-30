"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { type CheckoutState, startCheckout } from "./actions";

const field =
  "w-full rounded-[22px] border-2 border-ink/10 bg-sunny/25 px-5 text-[17px] outline-none placeholder:text-ink/45 focus:border-ink";

/** Who it's for and from, then on to Stripe. Kept as typed if Convex says something's missing. */
export function GiftForm({ price }: { price: string }) {
  const [state, action] = useActionState<CheckoutState, FormData>(startCheckout, {});

  return (
    <form action={action} className="flex flex-col gap-4">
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

      <Pay price={price} />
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

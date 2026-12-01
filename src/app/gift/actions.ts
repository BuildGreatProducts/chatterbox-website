"use server";

import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import { ConvexError } from "convex/values";
import { redirect } from "next/navigation";
import { convexUrl } from "@/lib/shares";

export type GiftFormValues = { toName: string; fromName: string; message: string };
export type CheckoutState = { error?: string; values?: GiftFormValues };

/** Starts Stripe Checkout for the gift and sends the buyer there. Convex checks the names. */
export async function startCheckout(_previous: CheckoutState, form: FormData): Promise<CheckoutState> {
  const values: GiftFormValues = {
    toName: String(form.get("toName") ?? ""),
    fromName: String(form.get("fromName") ?? ""),
    message: String(form.get("message") ?? ""),
  };

  let url: string;
  try {
    ({ url } = await new ConvexHttpClient(convexUrl).action(anyApi.gifts.checkout, {
      toName: values.toName,
      fromName: values.fromName,
      message: values.message || undefined,
      // The label on the link they followed, /gift?ref=<label>, so we know which links sell gifts.
      channel: String(form.get("channel") ?? "") || undefined,
    }));
  } catch (error) {
    const message = error instanceof ConvexError && typeof error.data === "string" ? error.data : null;
    return { error: message ?? "We couldn’t start the payment. Try again in a moment.", values };
  }
  redirect(url);
}

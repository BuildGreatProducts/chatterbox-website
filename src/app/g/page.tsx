import type { Metadata } from "next";
import { SlimHeader } from "@/components/SlimHeader";
import { CodeForm } from "./CodeForm";

// For a gift code written in a card: getchatterbox.app/g, then the code.

export const metadata: Metadata = {
  title: "Open a gift",
  description: "Got a Chatterbox gift code? Enter it here to claim your year.",
};

export default function EnterCodePage() {
  return (
    <main className="mx-auto flex w-full max-w-120 flex-col gap-3 px-4 pt-2 pb-12">
      <SlimHeader />
      <section className="flex flex-col gap-4 rounded-[36px] bg-paper px-5.5 pt-6 pb-5.5">
        <h1 className="font-display text-[28px] leading-[1.1] font-extrabold tracking-tight">Open a gift</h1>
        <p>Type the code from your card. It looks like 7K3M-QX9P-A2BC.</p>
        <CodeForm />
      </section>
    </main>
  );
}

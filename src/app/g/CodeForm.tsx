"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function CodeForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const cleaned = code.toUpperCase().replace(/[^0-9A-Z]/g, "");

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        router.push(`/g/${cleaned.match(/.{1,4}/g)?.join("-") ?? ""}`);
      }}
    >
      <input
        value={code}
        onChange={(event) => setCode(event.target.value)}
        aria-label="Gift code"
        placeholder="7K3M-QX9P-A2BC"
        autoCapitalize="characters"
        autoComplete="off"
        spellCheck={false}
        className="h-14 w-full rounded-[22px] border-2 border-ink/10 bg-sunny/25 px-5 text-center font-display text-xl font-extrabold tracking-widest uppercase outline-none placeholder:text-ink/30 focus:border-ink"
      />
      <button
        type="submit"
        disabled={cleaned.length !== 12}
        className="flex h-14 items-center justify-center rounded-full bg-ink text-[17px] font-extrabold text-paper hover:bg-cobalt disabled:opacity-40"
      >
        Open it
      </button>
    </form>
  );
}

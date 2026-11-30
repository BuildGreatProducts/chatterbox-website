import Link from "next/link";

/** The small top bar on the phone-first pages: shared chats and gifts. */
export function SlimHeader({ aside }: { aside?: string }) {
  return (
    <div className="flex h-11 items-center justify-between gap-3 px-2">
      <Link href="/" className="font-display text-base font-extrabold tracking-tight">
        chatterbox
      </Link>
      {aside && <span className="text-right text-[13px] font-bold">{aside}</span>}
    </div>
  );
}

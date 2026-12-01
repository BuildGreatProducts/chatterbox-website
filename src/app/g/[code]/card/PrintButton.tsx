"use client";

/** Opens the browser's print window. The card is the only thing on the page that prints. */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="flex h-13 items-center justify-center rounded-full bg-ink px-7 text-[17px] font-extrabold text-paper hover:bg-cobalt"
    >
      Print the card
    </button>
  );
}

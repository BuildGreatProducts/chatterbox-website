import { Play } from "@/components/Icons";

// One year on: the same question, answered at 3 and at 4, as two player cards.

/** A made-up but steady waveform, so every render draws the same bars. */
function levels(count: number, seed: number) {
  return Array.from({ length: count }, (_, i) =>
    Math.round(8 + 36 * Math.abs(Math.sin(i * 0.9 + seed) * Math.cos(i * 0.37 + seed * 2))),
  );
}

function ClipCard({
  label,
  when,
  bars,
  played,
  className,
}: {
  label: string;
  when: string;
  bars: number[];
  played: number;
  className: string;
}) {
  return (
    <div className={`flex flex-col gap-3.5 rounded-[28px] px-6 py-5.5 text-ink ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <span className="font-black">{label}</span>
        <span className="text-sm font-semibold">{when}</span>
      </div>
      <div className="flex items-center gap-3.5">
        <span aria-hidden="true" className="flex size-12 flex-none items-center justify-center rounded-full bg-ink text-paper">
          <Play />
        </span>
        <div aria-hidden="true" className="flex h-12 min-w-0 flex-1 items-center gap-[3px] overflow-hidden">
          {bars.map((height, i) => (
            <span
              key={i}
              className={`w-1 flex-none rounded-sm ${i < played ? "bg-ink" : "bg-ink/30"}`}
              style={{ height }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ThenAndNow() {
  return (
    <figure className="m-0 flex min-w-0 flex-[1_1_480px] flex-col gap-3.5">
      <figcaption className="mb-1.5 font-display text-[22px] leading-tight font-bold tracking-tight">
        “Why does the moon follow the car?”
      </figcaption>
      <ClipCard label="Then · Age 3" when="14 Mar 2025 · 0:24" bars={levels(34, 0.6)} played={34} className="bg-bubble" />
      <ClipCard label="Now · Age 4" when="14 Mar 2026 · 0:51" bars={levels(60, 1.7)} played={22} className="bg-sunny" />
    </figure>
  );
}

import { Pal } from "@/components/Pal";

// The app's Today screen on an iPhone outline, with the other pals standing round it.

const week = [
  { day: "M", dot: "bg-cobalt" },
  { day: "T", dot: "bg-tangerine" },
  { day: "W", dot: "bg-leaf" },
  { day: "T", dot: "bg-bubble" },
  { day: "F", dot: "bg-cobalt" },
  { day: "S", dot: "border-[3px] border-dashed border-ink" },
  { day: "S", dot: "border-[3px] border-ink/25" },
];

export function TodayPhone() {
  return (
    <div className="relative mx-auto h-[690px] w-full max-w-[540px]" role="img" aria-label="Chatterbox on an iPhone, asking today’s question: What makes you feel brave?">
      <div
        aria-hidden="true"
        className="absolute top-2.5 left-1/2 flex h-[640px] w-[304px] -translate-x-1/2 flex-col gap-3.5 overflow-hidden rounded-[52px] border-[10px] border-ink bg-sunny px-4 pt-6.5 pb-4.5 shadow-[0_30px_60px_rgba(18,18,18,0.18)]"
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-[17px] font-extrabold tracking-tight">chatterbox</span>
          <span className="flex size-[34px] items-center justify-center rounded-full bg-cobalt text-sm font-extrabold text-paper">M</span>
        </div>
        <div className="flex justify-between">
          {week.map(({ day, dot }, index) => (
            <div key={index} className="flex flex-col items-center gap-1.5 text-[11px] font-black">
              <span>{day}</span>
              <span className={`block size-[26px] rounded-full ${dot}`} />
            </div>
          ))}
        </div>
        <p className="mt-1 text-[13px] font-bold">Tuesday · day 12</p>
        <p className="-mt-2 font-display text-lg font-bold tracking-tight">Today, ask Milo</p>
        <div className="flex flex-col gap-2.5 rounded-[26px] bg-cobalt px-4 pt-4 pb-4.5 text-paper">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-paper/20 px-2.5 py-1 text-[11px] font-extrabold">Feelings with Bloop</span>
            <Pal pal="bloop" bodyColor="#ffd23f" showsLegs={false} className="w-[54px]" />
          </div>
          <p className="font-display text-[22px] leading-[1.12] font-extrabold tracking-tight">What makes you feel brave?</p>
          <p className="text-[12.5px] leading-snug text-paper/90">Tip: wait a beat after they answer. Then ask, “What else?”</p>
        </div>
        <div className="mt-auto flex flex-col items-center gap-2.5">
          <span className="flex size-[76px] items-center justify-center rounded-full bg-ink">
            <span className="size-[30px] rounded-full bg-tangerine" />
          </span>
          <span className="text-sm font-extrabold">Record Milo’s answer</span>
        </div>
      </div>
      <Pal pal="squish" bounces className="absolute bottom-2.5 left-0 w-1/4" />
      <Pal pal="tri" bounces hopDelay="-0.5s" className="absolute top-[110px] right-0 w-[24%]" />
      <Pal pal="arch" mood="wow" bounces hopDelay="-0.9s" className="absolute right-[3%] bottom-0 w-[19%]" />
    </div>
  );
}

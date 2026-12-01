import { Pal } from "@/components/Pal";
import { giftUrl } from "@/lib/gifts";
import { appStoreFromShare } from "@/lib/shares";
import { plans } from "@/lib/site";

/** The two invites under a shared chat (6.5): for parents among the listeners, and for gift-givers. */
export function Invites() {
  return (
    <>
      <section className="flex flex-col gap-2.5 rounded-[36px] bg-cobalt px-5.5 pt-5.5 pb-5 text-paper">
        <div className="flex items-center justify-between gap-2.5">
          <h2 className="font-display text-[22px] leading-[1.12] font-extrabold tracking-tight">Little ones of your own?</h2>
          <div className="flex flex-none items-end gap-1">
            <Pal pal="bloop" bodyColor="#ffd23f" showsLegs={false} className="w-8" />
            <Pal pal="squish" showsLegs={false} className="w-7" />
          </div>
        </div>
        <p>One question a day for ages 2 to 6, and every answer kept.</p>
        <a
          href={appStoreFromShare()}
          className="mt-1 flex h-13 items-center justify-center rounded-full bg-sunny text-[17px] font-extrabold text-ink hover:bg-paper"
        >
          Get Chatterbox on iPhone
        </a>
        <p className="text-center text-sm">Your first chat is free.</p>
      </section>

      {giftUrl && (
        <section className="flex flex-col gap-2.5 rounded-[36px] bg-bubble p-5.5">
          <div className="flex items-center justify-between gap-2.5">
            <h2 className="font-display text-[22px] leading-[1.12] font-extrabold tracking-tight">Give Chatterbox as a gift</h2>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
              <rect x="3" y="8" width="18" height="5" rx="1" />
              <path d="M5 13v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7M12 8v13M12 8S10.5 3.5 8 4.2C6 4.8 7 8 12 8zM12 8s1.5-4.5 4-3.8C18 4.8 17 8 12 8z" />
            </svg>
          </div>
          <p>A year of questions for a family with little ones. You’ll get a link to send them, and it starts when they open it.</p>
          <a
            href={`${giftUrl}?ref=share`}
            className="mt-1 flex h-13 items-center justify-center rounded-full bg-ink text-[17px] font-extrabold text-paper hover:bg-cobalt"
          >
            Give a year · {plans.yearly.price} + tax
          </a>
        </section>
      )}
    </>
  );
}

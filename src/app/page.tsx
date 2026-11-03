import Link from "next/link";
import { ArrowRight, Check, Download, Lock, NoEntry, Phone } from "@/components/Icons";
import { Pal, type PalName } from "@/components/Pal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThenAndNow } from "@/components/home/ThenAndNow";
import { TodayPhone } from "@/components/home/TodayPhone";
import { Eyebrow, SectionTitle } from "@/components/Type";
import { plans, site } from "@/lib/site";

const steps = [
  {
    title: "We pick the question",
    body: "A new one every day, made for their age. One gentle nudge arrives at a quiet minute you choose: breakfast, after nursery, bath time or bedtime.",
  },
  {
    title: "You ask, they answer",
    body: "Read it out, tap record and let them talk. Two-year-olds get two pictures to point at, with a tip for the follow-up question.",
  },
  {
    title: "Their answer is kept",
    body: "Every answer goes into their own Chatterbox, with the question, the date and their age. Star the ones that make you laugh.",
  },
];

// Each card is the pal's colour, so the pal itself is drawn in Sunny, as in the app.
const pals: { pal: PalName; kind: string; name: string; example: string; card: string }[] = [
  { pal: "bloop", kind: "Feelings", name: "Bloop", example: "What makes you feel brave?", card: "bg-cobalt text-paper" },
  { pal: "tri", kind: "Imagination", name: "Tri", example: "What would a fish say if it could talk?", card: "bg-tangerine" },
  { pal: "squish", kind: "My day", name: "Squish", example: "What made you laugh today?", card: "bg-leaf" },
  { pal: "arch", kind: "Big wonders", name: "Arch", example: "Why does the moon follow the car?", card: "bg-bubble" },
];

const promises = [
  {
    icon: Phone,
    badge: "bg-leaf",
    title: "It starts on your phone",
    body: "Chatterbox works offline and needs no account to begin. Recordings are made and kept on your iPhone.",
  },
  {
    icon: Lock,
    badge: "bg-cobalt text-paper",
    title: "Backup only you can open",
    body: "Sign in with Apple or Google and every chat is backed up privately, so a new phone gets them all back.",
  },
  {
    icon: NoEntry,
    badge: "bg-tangerine",
    title: "Never used to train AI",
    body: "No ads, no tracking, nothing sold. Our analytics never see a child’s name, a question or a recording.",
  },
  {
    icon: Download,
    badge: "bg-bubble",
    title: "Yours to keep or delete",
    body: "Export every chat as audio files whenever you like. Delete your account and every recording goes with it.",
  },
];

const faqs = [
  {
    q: "What ages is Chatterbox for?",
    a: "Two to six. At two, questions come with two pictures to point at. As your child grows, the questions grow with them.",
  },
  {
    q: "How long does it take?",
    a: "About a minute. One question, one answer, at a quiet moment you choose. If now isn’t good, tap Not today.",
  },
  {
    q: "What if we miss a day?",
    a: "Nothing breaks and nothing nags. Swap a question you don’t fancy, skip a day, or pick it up tomorrow.",
  },
  {
    q: "Can I use it with more than one child?",
    a: "Yes. Each child gets their own Chatterbox and questions made for their age, all on one plan.",
  },
  {
    q: "Who can hear the recordings?",
    a: "Only you. They’re kept on your phone and, if you turn on backup, in a private backup only your account can open. They’re never used to train AI.",
  },
  {
    q: "Do I need an account?",
    a: "Not to start. Sign in with Apple or Google when you want backup, so your chats follow you to a new phone.",
  },
  {
    q: "What happens if I cancel?",
    a: "Questions pause at the end of your plan. Nothing is deleted: every clip stays on your phone, backed up and free to export.",
  },
  {
    q: "Is there an Android version?",
    a: "Not yet. Chatterbox is for iPhone, on iOS 17 or later.",
  },
];

function Ticks({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-8 gap-y-3 font-bold ${className}`}>
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-2.5">
          <Check className="size-[22px] flex-none" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function AppStoreButton({ className }: { className: string }) {
  return (
    <a
      href={site.appStoreUrl}
      className={`inline-flex min-h-15 items-center gap-3 rounded-full px-8 text-lg font-extrabold ${className}`}
    >
      Download on the App Store
      <ArrowRight />
    </a>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader current="home" />
      <main>
        {/* Hero */}
        <section className="px-6 pt-6 pb-24">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-16 gap-y-12">
            <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-7">
              <p className="self-start rounded-full bg-paper px-4 py-2 text-[15px] font-extrabold">For parents of 2 to 6 year olds</p>
              <h1 className="font-display text-[clamp(44px,6.2vw,88px)] leading-[1.02] font-extrabold tracking-[-0.035em]">
                One little question a day.
              </h1>
              <p className="max-w-[30em] text-[clamp(19px,1.6vw,22px)] leading-normal">
                Ask it, record their answer, and keep their voice as they grow up. It takes a minute, and one day it will
                be the sound you most want to hear again.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <AppStoreButton className="bg-ink text-paper hover:bg-cobalt" />
                <p className="text-[15px] leading-snug font-bold">
                  Your first question is free.
                  <br />
                  Then a free week of Chatterbox Plus.
                </p>
              </div>
            </div>
            <div className="min-w-0 flex-[1_1_420px]">
              <TodayPhone />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="bg-paper px-6 py-28">
          <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <div className="flex max-w-3xl flex-col gap-4">
              <Eyebrow>How it works</Eyebrow>
              <SectionTitle>A minute a day. A voice you get to keep.</SectionTitle>
            </div>
            <ol className="grid gap-5 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="flex flex-col gap-3.5 rounded-[32px] bg-sunny p-8">
                  <span className="font-display text-[44px] leading-none font-extrabold tracking-tight">{index + 1}</span>
                  <h3 className="font-display text-2xl leading-tight font-bold tracking-tight">{step.title}</h3>
                  <p className="text-[17px] leading-relaxed">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The Shape Pals */}
        <section id="pals" className="px-6 py-28">
          <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
              <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-4">
                <Eyebrow>Meet the Shape Pals</Eyebrow>
                <SectionTitle>Four pals, four kinds of question.</SectionTitle>
              </div>
              <p className="min-w-0 flex-[1_1_340px] text-lg leading-relaxed">
                They take turns, so every week brings a mix of feelings, make-believe, the day just gone and the big
                questions small people love.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pals.map((p) => (
                <li key={p.pal} className={`flex min-h-95 flex-col gap-2 rounded-[32px] p-7 ${p.card}`}>
                  <Pal pal={p.pal} bodyColor="#ffd23f" className="mb-3 w-28" />
                  <h3 className="font-display text-[26px] font-extrabold tracking-tight">{p.kind}</h3>
                  <p className="text-[15px] font-extrabold">with {p.name}</p>
                  <p className="mt-auto text-lg leading-snug">“{p.example}”</p>
                </li>
              ))}
            </ul>
            <Ticks
              items={[
                "Questions grow with them, from age 2 to 6",
                "Swap any question you don’t fancy",
                "Brothers and sisters get their own",
              ]}
            />
          </div>
        </section>

        {/* One year on */}
        <section id="year" className="bg-ink px-6 py-28 text-paper">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-18 gap-y-14">
            <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5">
              <Eyebrow className="text-sunny">One year on</Eyebrow>
              <SectionTitle>Same question. A whole year of new words.</SectionTitle>
              <p className="text-lg leading-relaxed text-paper/85">
                A year after they answer, the question comes back round. Ask it again, then hear both answers side by
                side. Last year’s stays locked until you’ve recorded, so it can’t steer the new one.
              </p>
            </div>
            <ThenAndNow />
          </div>
        </section>

        {/* Private by design */}
        <section id="private" className="bg-paper px-6 py-28">
          <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
              <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-4">
                <Eyebrow>Private by design</Eyebrow>
                <SectionTitle>Their voice belongs to your family.</SectionTitle>
              </div>
              <Link href="/privacy" className="inline-flex min-h-12 items-center gap-2.5 text-[17px] font-extrabold underline underline-offset-4 hover:text-cobalt">
                Read the privacy policy
                <ArrowRight className="size-[18px]" />
              </Link>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {promises.map(({ icon: Icon, badge, title, body }) => (
                <li key={title} className="flex flex-col gap-3 rounded-[28px] border-2 border-hairline p-7">
                  <span className={`flex size-13 items-center justify-center rounded-full ${badge}`}>
                    <Icon className="size-6" />
                  </span>
                  <h3 className="font-display text-xl leading-tight font-bold tracking-tight">{title}</h3>
                  <p className="leading-relaxed">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="px-6 py-28">
          <div className="mx-auto flex max-w-5xl flex-col gap-12">
            <div className="flex flex-col items-center gap-4 text-center">
              <Eyebrow>Chatterbox Plus</Eyebrow>
              <SectionTitle>Try your first question before you pay a thing.</SectionTitle>
              <p className="max-w-[34em] text-lg leading-relaxed">
                Record a first chat for free. Then keep the questions coming with one plan for every child in the family.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-2.5 rounded-[32px] border-[3px] border-ink bg-paper p-8">
                <span className="self-start rounded-full bg-cobalt px-3.5 py-1.5 text-[13px] font-extrabold text-paper">
                  Best value · 1 week free
                </span>
                <h3 className="mt-2.5 text-xl font-black">Yearly</h3>
                <p className="flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-5xl font-extrabold tracking-tight">{plans.yearly.price}</span>
                  <span className="text-[17px] font-bold">a year</span>
                </p>
                <p className="leading-normal">
                  About {plans.yearly.perWeek} a week. Free for your first week, and we remind you before it ends.
                </p>
                <a
                  href={site.appStoreUrl}
                  className="mt-3.5 flex min-h-14 items-center justify-center rounded-full bg-ink text-[17px] font-extrabold text-paper hover:bg-cobalt"
                >
                  Start your free week
                </a>
              </div>
              <div className="flex flex-col gap-2.5 rounded-[32px] border-[3px] border-paper bg-paper p-8">
                <span className="self-start rounded-full bg-hairline px-3.5 py-1.5 text-[13px] font-extrabold">Flexible</span>
                <h3 className="mt-2.5 text-xl font-black">Weekly</h3>
                <p className="flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-5xl font-extrabold tracking-tight">{plans.weekly.price}</span>
                  <span className="text-[17px] font-bold">a week</span>
                </p>
                <p className="leading-normal">Pay as you go and stop whenever you like. No free week on this plan.</p>
                <a
                  href={site.appStoreUrl}
                  className="mt-3.5 flex min-h-14 items-center justify-center rounded-full border-2 border-ink text-[17px] font-extrabold hover:bg-ink hover:text-paper"
                >
                  Choose weekly
                </a>
              </div>
            </div>
            <Ticks
              className="justify-center"
              items={[
                "A new question every day",
                "One-year re-asks",
                "Private backup for every child",
                "Cancel any time, keep every clip",
              ]}
            />
            <p className="max-w-[46em] self-center text-center text-sm leading-relaxed">
              US prices shown; the App Store shows the price where you live. Paid through your Apple ID and renews
              automatically unless you cancel at least 24 hours before the period ends. See the{" "}
              <Link href="/terms" className="underline underline-offset-2 hover:text-cobalt">
                terms of use
              </Link>
              .
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-paper px-6 py-28">
          <div className="mx-auto flex max-w-6xl flex-col gap-12">
            <SectionTitle>Questions from grown-ups</SectionTitle>
            <dl className="grid gap-x-16 md:grid-cols-2">
              {faqs.map((faq) => (
                <div key={faq.q} className="flex flex-col gap-2.5 border-t-2 border-hairline pt-6.5 pb-7.5">
                  <dt className="text-xl leading-snug font-black">{faq.q}</dt>
                  <dd className="text-[17px] leading-relaxed">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Final call to action */}
        <section id="get" className="overflow-hidden bg-cobalt px-6 pt-28 text-paper">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 text-center">
            <h2 className="max-w-[13em] font-display text-[clamp(36px,5vw,72px)] leading-[1.04] font-extrabold tracking-[-0.035em]">
              Ask your first question tonight.
            </h2>
            <p className="max-w-[30em] text-[19px] leading-normal">
              It takes under a minute to set up. No sign-up until you want backup.
            </p>
            <AppStoreButton className="bg-sunny text-ink hover:bg-paper" />
            <p className="text-[15px] font-bold">For iPhone, iOS 17 or later</p>
            <div className="-mb-1.5 mt-10 flex w-full max-w-[760px] items-end justify-center gap-[clamp(8px,2vw,24px)]">
              <Pal pal="squish" bounces className="w-[22%]" />
              <Pal pal="bloop" mood="wow" bodyColor="#ffd23f" bounces hopDelay="-0.35s" className="w-[28%]" />
              <Pal pal="tri" bounces hopDelay="-0.7s" className="w-[24%]" />
              <Pal pal="arch" bounces hopDelay="-1.05s" className="w-[20%]" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

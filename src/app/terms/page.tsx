import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { plans, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using Chatterbox and Chatterbox Plus, in plain words.",
};

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "These terms",
    body: (
      <p>
        These terms are an agreement between you and {site.companyName} (“we”, “us”), {site.companyAddress}, for your use
        of the Chatterbox app and Chatterbox Plus. By downloading or using Chatterbox you agree to them. Our{" "}
        <Link href="/privacy">privacy policy</Link> explains how we handle your data.
      </p>
    ),
  },
  {
    id: "using",
    title: "Using Chatterbox",
    body: (
      <p>
        Chatterbox is for parents and carers aged 18 or over, for personal, non-commercial use with the children in their
        care. We give you a personal, non-transferable licence to use the app on Apple devices you own or control, under
        these terms and Apple’s Usage Rules.
      </p>
    ),
  },
  {
    id: "plus",
    title: "Chatterbox Plus",
    body: (
      <>
        <p>
          You can record your first chat for free. A new question every day, the one-year re-asks and private backup come
          with Chatterbox Plus, an auto-renewing subscription sold through the App Store:
        </p>
        <div className="flex flex-wrap gap-3.5">
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1 rounded-3xl border-2 border-ink px-5.5 py-5">
            <span className="text-[15px] font-black">Yearly</span>
            <span className="font-display text-[28px] font-extrabold tracking-tight">{plans.yearly.price} a year</span>
            <span className="text-[15px] leading-normal">Free for the first week for new subscribers</span>
          </div>
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1 rounded-3xl border-2 border-hairline px-5.5 py-5">
            <span className="text-[15px] font-black">Weekly</span>
            <span className="font-display text-[28px] font-extrabold tracking-tight">{plans.weekly.price} a week</span>
            <span className="text-[15px] leading-normal">No free week</span>
          </div>
        </div>
        <ul>
          <li>
            Prices are shown in the App Store in your local currency and may include tax. One plan covers every child on
            your account.
          </li>
          <li>Payment is taken from your Apple ID when you confirm the purchase or, with a free week, when the week ends.</li>
          <li>
            Your plan renews automatically for the same period and price unless you turn off auto-renew at least 24 hours
            before the current period ends.
          </li>
          <li>
            Manage or cancel in your iPhone’s Settings → your name → Subscriptions, or from Settings → Your plan in
            Chatterbox. If you cancel a free week, you aren’t charged.
          </li>
          <li>Refunds are handled by Apple under its own policies; request one at reportaproblem.apple.com.</li>
          <li>If we change the price, Apple will tell you before it applies, and you can cancel before then.</li>
        </ul>
      </>
    ),
  },
  {
    id: "ending",
    title: "When a plan ends",
    body: (
      <p>
        New questions pause at the end of your last paid period. Nothing is deleted: every chat stays on your phone and
        in your backup, and you can still play it and export it. Pick up again whenever you like.
      </p>
    ),
  },
  {
    id: "gifts",
    title: "Gifts",
    body: (
      <>
        <p>
          A gift is one payment, on this website, for a year of Chatterbox Plus for someone else. It doesn’t renew and
          nobody is charged again. The year starts when they claim it, by signing in on the gift’s page, and it belongs
          to the account they claim it with. A gift can be claimed once, and doesn’t expire before it’s claimed. If
          someone claims more than one, the years follow on from each other.
        </p>
        <p>
          Gifts are sold through Onelink, Stripe’s payments service, which is the seller named on your receipt and
          adds any tax that applies where you live to the price at checkout. If a gift hasn’t been claimed, email {site.supportEmail} for a refund. Onelink
          may also refund a payment itself. A gift that’s refunded before it’s claimed will no longer work. Gifts
          can’t be exchanged for cash. Whoever claims a gift agrees to these terms when they use Chatterbox.
        </p>
      </>
    ),
  },
  {
    id: "recordings",
    title: "Your recordings",
    body: (
      <>
        <p>
          You own everything you record in Chatterbox. If you turn on backup, you give us permission to store, copy and
          send your recordings and the details around them only so we can back them up and restore them to you. We don’t
          use them to train AI, for marketing, or for anything else, and we don’t share them except with the services
          listed in our privacy policy.
        </p>
        <p>
          Backup is there to protect your chats, but please export the ones that matter most from time to time. You can
          export everything at any time, even without a plan.
        </p>
      </>
    ),
  },
  {
    id: "account",
    title: "Your account",
    body: (
      <p>
        You don’t need an account to use Chatterbox. For backup you sign in with Apple or Google, and anyone who can open
        that account can reach your backup, so keep it secure. You can sign out or delete your account in Settings at any
        time. Deleting it removes every recording from the backup and cannot be undone. It does not cancel your
        subscription, which you manage through Apple.
      </p>
    ),
  },
  {
    id: "fair",
    title: "Fair use",
    body: (
      <>
        <p>Please don’t:</p>
        <ul>
          <li>record anyone, child or adult, without the right to do so;</li>
          <li>use Chatterbox to store anything unlawful, harmful or that you don’t have rights to;</li>
          <li>copy, resell, reverse engineer or interfere with the app, its questions or our backend;</li>
          <li>try to reach anyone else’s data.</li>
        </ul>
        <p>
          If you break these terms in a serious way, we may suspend or end your access to backup. We’ll tell you why, and
          you can still export your chats.
        </p>
      </>
    ),
  },
  {
    id: "ours",
    title: "Our part",
    body: (
      <>
        <p>
          The app, its questions and tips, the Shape Pals and the Chatterbox name belong to us or our licensors. We’ll keep
          improving Chatterbox, which means features and questions will change. If we make a change that takes away
          something important you’ve paid for, we’ll tell you first.
        </p>
        <p>
          We work hard to keep Chatterbox running and your backup safe, but we can’t promise the app will always be
          available or free of errors. The questions are conversation starters, not advice about your child’s speech or
          development; if you have concerns, talk to a health professional.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Liability",
    body: (
      <p>
        Nothing in these terms limits our liability for death or personal injury caused by our negligence, for fraud, or
        for anything else the law doesn’t allow us to limit, and nothing affects your legal rights as a consumer. Apart
        from that, we aren’t responsible for losses that weren’t foreseeable, or for business losses, and our total
        liability to you is limited to what you paid for Chatterbox Plus in the 12 months before the claim.
      </p>
    ),
  },
  {
    id: "apple",
    title: "Apple",
    body: (
      <p>
        These terms are between you and us, not Apple, and we, not Apple, are responsible for Chatterbox and its content.
        Apple has no duty to provide maintenance or support for it. If the app fails to meet any warranty that applies,
        you can tell Apple, and Apple will refund the purchase price; beyond that, Apple has no warranty obligation. Apple
        isn’t responsible for any claims about the app, including product liability, legal or regulatory compliance,
        consumer protection, or intellectual property. Apple and its subsidiaries are third-party beneficiaries of these
        terms and may enforce them against you.
      </p>
    ),
  },
  {
    id: "law",
    title: "Changes and the law",
    body: (
      <p>
        We may update these terms. We’ll change the date at the top, and if a change matters, we’ll tell you in the app
        before it applies. These terms are governed by the laws of England and Wales, and the courts there can hear
        disputes. If you live elsewhere, you keep the protections of your local consumer law and can bring a claim in your
        local courts.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    highlight: true,
    body: (
      <p>
        Questions, problems or complaints: email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> or write
        to {site.companyName}, {site.companyAddress}. We’ll do our best to put things right.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      page="terms"
      eyebrow="Terms of use"
      title="The deal, in plain words."
      pal="tri"
      shortVersion={[
        "Your recordings are yours. We only store them so we can back them up and give them back.",
        "Chatterbox Plus renews through your Apple ID until you cancel it.",
        "Cancel any time. Questions pause, but nothing you recorded is deleted.",
        "Only record children you’re responsible for, or with their parent’s permission.",
      ]}
      sections={sections}
    />
  );
}

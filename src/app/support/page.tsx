import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/site";

// Help for parents using the app and for people giving or claiming a gift. This is the Support URL
// on the App Store listing, so it has to load and offer a way to get in touch.

export const metadata: Metadata = {
  title: "Support",
  description: "Help with Chatterbox: daily questions, backup, sharing a chat, your plan and gifts. Or email us.",
};

const email = <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>;

/** One question and its answer. */
function Answer({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="text-[19px] leading-snug font-extrabold">{question}</h3>
      {children}
    </div>
  );
}

const sections: LegalSection[] = [
  {
    id: "questions",
    title: "The daily question",
    body: (
      <>
        <Answer question="Can I change today’s question?">
          <p>Yes. On Today, tap the swap button beside the Save button and choose another. Swap as often as you like.</p>
        </Answer>
        <Answer question="How do I change when the daily nudge arrives?">
          <p>
            Tap your child’s name at the top of Today, then Settings → Daily nudge. If nudges don’t arrive, check that
            notifications are on for Chatterbox in your iPhone’s Settings.
          </p>
        </Answer>
        <Answer question="How do I add another child?">
          <p>
            Tap your child’s name at the top of Today, then Add a child. Each child gets a Shape Pal and questions for
            that age.
          </p>
        </Answer>
      </>
    ),
  },
  {
    id: "chats",
    title: "Your chats and backup",
    navLabel: "Chats and backup",
    body: (
      <>
        <Answer question="I’ve got a new phone. How do I get my chats back?">
          <p>
            Install Chatterbox, tap “I already use Chatterbox” and sign in the same way as before, with Apple or Google.
            Your children and chats come back from your backup.
          </p>
        </Answer>
        <Answer question="How do I download all my recordings?">
          <p>
            Settings → Export all chats. You get a zip with a folder for each child, the recordings as audio files, and a
            spreadsheet listing every chat. This works with or without a plan.
          </p>
        </Answer>
        <Answer question="How do I delete one chat?">
          <p>Open it in the Chatterbox tab and tap Delete this chat. It’s removed from your backup too.</p>
        </Answer>
        <Answer question="Which account am I signed in with?">
          <p>Settings → Backup shows it, and that’s where you sign out.</p>
        </Answer>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Sharing a chat with family",
    navLabel: "Sharing",
    body: (
      <>
        <Answer question="How do I send a chat to someone?">
          <p>
            Open the chat in the Chatterbox tab and tap Share with family. Say who it’s for, then send the link however
            you like. They listen in a browser and don’t need the app. Sharing needs backup, so you’ll be signed in first.
          </p>
        </Answer>
        <Answer question="How do I stop sharing?">
          <p>
            Open the chat. Under “Shared with” you’ll see everyone you sent it to: tap one and choose Stop sharing. That
            link stops working straight away.
          </p>
        </Answer>
      </>
    ),
  },
  {
    id: "plus",
    title: "Chatterbox Plus",
    body: (
      <>
        <Answer question="How do I cancel my subscription?">
          <p>
            On your iPhone, open Settings, tap your name, then Subscriptions → Chatterbox. You can also get there in the
            app: Settings, then your plan, then Cancel plan. Cancel at least a day before your free week or plan ends to
            avoid being charged.
          </p>
        </Answer>
        <Answer question="What happens to my chats if I stop subscribing?">
          <p>
            They stay yours. You can still play, star and export every chat. New daily questions pause until you
            subscribe again.
          </p>
        </Answer>
        <Answer question="I subscribed but the app still asks me to.">
          <p>
            Tap Restore on that screen, or Settings → Restore purchases, using the same Apple ID you subscribed with.
          </p>
        </Answer>
        <Answer question="Can I have a refund?">
          <p>
            Subscriptions are sold by Apple, which handles refunds: ask at{" "}
            <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
          </p>
        </Answer>
      </>
    ),
  },
  {
    id: "gifts",
    title: "Gifts",
    body: (
      <>
        <Answer question="I bought a gift. Where’s the link?">
          <p>
            It’s on the page you saw after paying, and we emailed it to the address you gave at checkout. If you can’t
            find it, email {email} from that address and we’ll send it again.
          </p>
        </Answer>
        <Answer question="I’ve been given a gift. How do I use it?">
          <p>
            Open the link and sign in with Apple or Google. Then get Chatterbox on your iPhone and sign in the same way.
            Your year starts when you claim it. If you only have the code, type it in at{" "}
            <Link href="/g">getchatterbox.app/g</Link>.
          </p>
        </Answer>
        <Answer question="I claimed a gift, but the app doesn’t show it.">
          <p>
            The gift belongs to the account you claimed it with. In the app, Settings → Backup shows which account you’re
            signed in with. If it’s a different one, sign out and sign in with the one you used on the gift’s page.
          </p>
        </Answer>
        <Answer question="I already pay for Chatterbox Plus. What happens if I claim a gift?">
          <p>
            You get the gift year, but it doesn’t pause a subscription bought in the App Store. Cancel that in your
            iPhone’s Settings if you don’t want to pay for both.
          </p>
        </Answer>
        <Answer question="Can I have a refund for a gift?">
          <p>If it hasn’t been claimed, yes. Email {email} from the address you paid with.</p>
        </Answer>
      </>
    ),
  },
  {
    id: "account",
    title: "Your account and privacy",
    navLabel: "Account and privacy",
    body: (
      <>
        <Answer question="Are my recordings private?">
          <p>
            Yes. Only your account can play them, unless you send one to family as a link. They’re encrypted, and never
            used to train AI. See the <Link href="/privacy">privacy policy</Link>.
          </p>
        </Answer>
        <Answer question="How do I delete my account?">
          <p>
            Settings → Delete my account. This deletes every recording and your account from our servers, and can’t be
            undone, so export your chats first if you want to keep them. It doesn’t cancel a subscription: do that in
            your iPhone’s Settings.
          </p>
        </Answer>
      </>
    ),
  },
  {
    id: "contact",
    title: "Still stuck?",
    highlight: true,
    body: (
      <p>
        Email {email} and tell us what happened and what you expected. We reply within two working days. You can also
        write to {site.companyName}, {site.companyAddress}.
      </p>
    ),
  },
];

export default function SupportPage() {
  return (
    <LegalPage
      page="support"
      eyebrow="Support"
      title="Need a hand?"
      pal="squish"
      lead="Most answers are below. If yours isn’t, email us."
      summaryTitle="Get in touch"
      shortVersion={[
        <>
          Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. A person reads every message.
        </>,
        "We reply within two working days.",
        "Tell us what happened and what you expected, and which iPhone you have.",
        "Asking about a gift? Write from the email address you paid with.",
      ]}
      sections={sections}
    />
  );
}

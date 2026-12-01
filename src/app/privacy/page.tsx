import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Chatterbox looks after your family’s recordings: kept on your phone, backed up privately, never sold or used to train AI.",
};

// The services the app uses, and where each keeps the data.
const processors = [
  { name: "Apple", does: "App Store purchases and Sign in with Apple", gets: "Payment details (we never see them), your Apple sign-in", where: "Worldwide" },
  { name: "Google", does: "Sign in with Google", gets: "Your Google sign-in, if you choose it", where: "Worldwide" },
  { name: "Clerk", does: "Sign-in accounts", gets: "Email address, name if shared, account id", where: "United States" },
  {
    name: "Convex",
    does: "Private backup and file storage",
    gets: "Recordings, children’s names and birthdays, question history, settings",
    where: "United States",
  },
  { name: "RevenueCat", does: "Subscription status", gets: "Account id, purchase history", where: "United States" },
  { name: "PostHog", does: "Product analytics", gets: "Account id, five events, app and iOS version", where: "European Union" },
  { name: "Stripe", does: "Sells gifts and takes the payment, as Onelink", gets: "The buyer’s payment details and email, the names on the gift", where: "United States" },
  { name: "Resend", does: "Sending a gift’s link to its buyer", gets: "The buyer’s email address, the names on the gift", where: "United States" },
];

const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <p>
        Chatterbox is an iPhone app made by {site.companyName} (“we”, “us”), {site.companyAddress}. We are the controller
        of the personal data described here. This policy covers the Chatterbox app and this website.
      </p>
    ),
  },
  {
    id: "phone",
    title: "What stays on your phone",
    body: (
      <>
        <p>
          Everything you make in Chatterbox is saved on your iPhone first: your children’s names and birthdays, the pal
          and kind of questions you chose for each child, every recording, the questions asked and when, the answers you
          starred, and your daily nudge time. Without backup, none of this leaves your phone, and we can’t see it.
        </p>
        <p>Deleting the app deletes this data from your phone. Export anything you want to keep first.</p>
      </>
    ),
  },
  {
    id: "backup",
    title: "What we collect when you turn on backup",
    navLabel: "Backup",
    body: (
      <>
        <p>
          Backup is how your chats survive a lost or new phone. To turn it on you sign in with Apple or Google. We then
          receive:
        </p>
        <ul>
          <li>
            <strong>Your sign-in details:</strong> your email address (or Apple’s private relay address, if you chose to
            hide yours), the name on that account if it shares one, and an account id.
          </li>
          <li>
            <strong>Your children’s details:</strong> each child’s name, birthday, pal and question setting.
          </li>
          <li>
            <strong>Your chats:</strong> each recording, with the question, its date, its length, the picture your child
            picked (for two-year-olds), whether you starred it, and the shape of its waveform.
          </li>
          <li>
            <strong>Your daily log:</strong> which question was offered each day, and whether it was recorded, swapped or
            skipped.
          </li>
          <li>
            <strong>Your settings:</strong> your nudge time and time zone.
          </li>
        </ul>
        <p>
          We use this only to keep your backup and restore it to your phones. Every request to the backup is checked
          against your sign-in, so one parent can never read another’s data.
        </p>
      </>
    ),
  },
  {
    id: "payments",
    title: "Subscriptions and payments",
    body: (
      <p>
        Chatterbox Plus is bought through the App Store. Apple handles payment, and we never see your card details. Our
        subscription service, RevenueCat, tells us whether your plan is active, on a free week, cancelled or ended, and
        when it renews, so the app knows what to unlock and so we can help if something goes wrong.
      </p>
    ),
  },
  {
    id: "analytics",
    title: "Analytics",
    body: (
      <>
        <p>
          To learn whether Chatterbox is working for families, the app sends a few events to PostHog, hosted in the EU:
          when the app is opened, and the first time a phone saves a chat, backs up, starts a free week and subscribes.
          Each event carries your account id once you sign in, whether it came from a test or real build, and basic
          device information such as iOS version and app version.
        </p>
        <p>
          No event ever includes a child’s name, a question, or any audio. Session recording and capture of on-screen
          text are switched off. This website uses no analytics or tracking cookies.
        </p>
      </>
    ),
  },
  {
    id: "permissions",
    title: "The microphone and notifications",
    navLabel: "Microphone and notifications",
    body: (
      <p>
        Chatterbox asks to use the microphone and only listens while you are recording an answer. The daily nudge is
        scheduled on your phone, so the time you pick is not sent anywhere to deliver it. You can turn off either
        permission in your iPhone’s Settings at any time.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <>
        <p>
          Chatterbox is made for parents and carers to use with their children. Children don’t have accounts, and the app
          isn’t meant to be used by a child on their own. A recording of your child, and their name and birthday, are
          personal data about your child: you decide whether to make, keep, export or delete them, and we handle them
          only to provide Chatterbox to you.
        </p>
        <p>
          If you are not a child’s parent or guardian, only record them with their parent’s permission. We do not
          knowingly collect personal data directly from children.
        </p>
      </>
    ),
  },
  {
    id: "links",
    title: "Chats you share with family",
    navLabel: "Shared chats",
    body: (
      <>
        <p>
          You can share one backed-up chat with someone, such as a grandparent, as a private link. Anyone who has the link
          can open its page on this website and listen, without an account. The page shows the question, the date, your
          child’s first name and age (unless you turn the name off), their pal, the name you gave the person, and your
          first name if your sign-in shared it. It never shows your other chats or your account.
        </p>
        <p>
          The person listening can send back a heart, a laugh, a wow or a short note, which only you see. We count how
          many times each link is played so you can see it in the app. The page sets no cookies and runs no analytics.
        </p>
        <p>
          You can stop a link at any time from the chat in the app, and deleting the chat stops all its links. A stopped
          link plays nothing. Shared pages are marked so search engines don’t list them.
        </p>
      </>
    ),
  },
  {
    id: "gifts",
    title: "Gifts",
    body: (
      <>
        <p>
          You can buy someone a year of Chatterbox on this website. When you do, we keep the names you give for who it’s
          for and who it’s from, your note, the amount paid and the email address you gave Stripe, so we can send you the
          gift’s link and help if something goes wrong. If the link that brought you to the gift page had a label saying
          where it came from, such as a newsletter’s name, or you used a discount code, we keep that with the gift too,
          so we know which of them people use. The label is read from the link and isn’t stored on your device. The gift
          is sold through Onelink, Stripe’s payments service, which
          is the seller on your receipt. It takes the payment, works out any tax and handles your payment details under
          Stripe’s own privacy policy; we never see your card details.
        </p>
        <p>
          The person you send it to claims it by signing in on the gift’s page with Apple or Google, the same way as in
          the app. We then record which account claimed it, and tell RevenueCat to give that account a year. Anyone with
          the link can see the names and note on the gift’s page, so only send it to the person it’s for. Signing in there
          sets Clerk’s sign-in cookies, which it needs to work, and nothing else. Gift pages are marked so search engines
          don’t list them.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>
          We don’t sell or rent personal data, and we don’t share it with advertisers or data brokers. We use these
          services to run Chatterbox. Each may only use your data to provide its service to us.
        </p>
        <div className="overflow-x-auto rounded-[20px] border-2 border-hairline">
          <table className="w-full min-w-[620px] border-collapse text-left text-[15px] leading-normal">
            <thead className="bg-sunny">
              <tr>
                <th scope="col" className="px-4.5 py-3.5 font-black">Service</th>
                <th scope="col" className="px-4.5 py-3.5 font-black">What it does</th>
                <th scope="col" className="px-4.5 py-3.5 font-black">What it receives</th>
                <th scope="col" className="px-4.5 py-3.5 font-black">Where</th>
              </tr>
            </thead>
            <tbody>
              {processors.map((p) => (
                <tr key={p.name} className="border-t-2 border-hairline align-top">
                  <th scope="row" className="px-4.5 py-3.5 font-extrabold">{p.name}</th>
                  <td className="px-4.5 py-3.5">{p.does}</td>
                  <td className="px-4.5 py-3.5">{p.gets}</td>
                  <td className="px-4.5 py-3.5">{p.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Where data is stored outside the UK or EU, we rely on the UK International Data Transfer Addendum and the EU
          Standard Contractual Clauses. We may also disclose data if the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "keep",
    title: "How long we keep it",
    body: (
      <ul>
        <li>
          <strong>Your backup</strong> is kept for as long as your account exists. Deleting a chat in the app deletes its
          recording from the backup too.
        </li>
        <li>
          <strong>When your plan ends,</strong> nothing is deleted. Your chats stay backed up and free to export.
        </li>
        <li>
          <strong>When you delete your account</strong> (Settings → Delete my account), every recording, every record
          about your children and your sign-in are deleted straight away. This can’t be undone.
        </li>
        <li>
          <strong>Analytics events</strong> are kept for 2 years. Apple, RevenueCat and Stripe keep purchase
          records, and we keep gift records, as the law on tax and accounting requires.
        </li>
      </ul>
    ),
  },
  {
    id: "rights",
    title: "Your choices and rights",
    body: (
      <>
        <p>
          You can do most of this yourself in the app: export every chat as audio files with a list of questions
          (Settings → Export all chats), change or remove a child, delete any chat, sign out, or delete your account.
        </p>
        <p>
          Depending on where you live, you also have the right to ask us for a copy of your data, to correct it, to
          delete it, to restrict or object to how we use it, and to move it elsewhere. Email us to do any of these. If
          you’re in the UK, you can complain to the Information Commissioner’s Office (ico.org.uk); in the EU, to your
          local data protection authority.
        </p>
        <p>
          We handle backup data because we need to in order to provide the service you asked for, and analytics because
          we have a legitimate interest in improving Chatterbox, in a way that leaves out anything about your children.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        Data travels over encrypted connections. Sign-in has no password to steal: it goes through Apple or Google.
        Access to the backup is limited to your account, and we test that one parent can never reach another’s data. No
        system is perfectly secure, so if we ever learn of a breach that affects you, we’ll tell you and the regulator as
        the law requires.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    navLabel: "Changes",
    body: (
      <p>
        If we change how we use your data, we’ll update this page and the date at the top. If the change is significant,
        we’ll tell you in the app before it takes effect.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    highlight: true,
    body: (
      <p>
        Questions about your data, or a request to see or delete it: email{" "}
        <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a> or write to {site.companyName},{" "}
        {site.companyAddress}. We reply within one month.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      page="privacy"
      eyebrow="Privacy policy"
      title="Your child’s voice stays yours."
      pal="bloop"
      shortVersion={[
        "Recordings are made and kept on your phone. Chatterbox works with no account at all.",
        "If you turn on backup, your chats go to a private backup that only your account can open.",
        "We never sell your data, show ads, track you across apps or use recordings to train AI.",
        "Our analytics count a handful of steps. They never see a child’s name, a question or a recording.",
        "You can export every chat, and deleting your account deletes every recording with it.",
      ]}
      sections={sections}
    />
  );
}

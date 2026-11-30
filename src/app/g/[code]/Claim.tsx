"use client";

import { ClerkProvider, useAuth, useClerk, useUser } from "@clerk/react";
import { ConvexReactClient, useMutation, useQuery } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { anyApi } from "convex/server";
import { ConvexError } from "convex/values";
import { useState } from "react";
import { appStoreFromGift, type GiftPreview } from "@/lib/gifts";

// Claiming happens here, on the website, not in the app: the person signs in with the account they
// use in Chatterbox, and Convex asks RevenueCat to give that account a year. The app then finds the
// plan on sign-in. Clerk and Convex load only on this page.

type Props = { code: string; initial: GiftPreview; convexUrl: string; clerkPublishableKey: string };

export function Claim({ code, initial, convexUrl, clerkPublishableKey }: Props) {
  const [convex] = useState(() => new ConvexReactClient(convexUrl));
  if (!clerkPublishableKey) {
    return <Card title="Claiming isn’t open yet">Try the link again later.</Card>;
  }
  return (
    <ClerkProvider publishableKey={clerkPublishableKey} appearance={signInLook} localization={signInWords(initial)}>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <ClaimSteps code={code} initial={initial} />
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

/**
 * The sign-in box, dressed as the rest of the page: the pals, a paper card, Unbounded for the title and
 * pill buttons. Clerk draws it in this page, so the site's font variables and colours reach it.
 */
const signInLook = {
  options: { logoImageUrl: "/pals.png", logoPlacement: "inside", socialButtonsVariant: "blockButton" },
  variables: {
    colorPrimary: "#121212",
    colorForeground: "#121212",
    colorMutedForeground: "#121212",
    colorBackground: "#ffffff",
    fontFamily: "var(--font-figtree), system-ui, sans-serif",
    borderRadius: "22px",
  },
  elements: {
    modalBackdrop: { backgroundColor: "rgb(18 18 18 / 0.72)", alignItems: "center" },
    cardBox: { borderRadius: "36px", boxShadow: "none", width: "min(400px, calc(100vw - 32px))" },
    card: { borderRadius: "36px 36px 0 0", boxShadow: "none", padding: "32px 22px 24px", gap: "22px" },
    logoBox: { height: "64px", justifyContent: "center" },
    logoImage: { height: "64px", width: "auto" },
    headerTitle: {
      fontFamily: "var(--font-unbounded), sans-serif",
      fontSize: "22px",
      lineHeight: 1.15,
      fontWeight: 800,
      letterSpacing: "-0.02em",
    },
    header: { gap: "10px" },
    headerSubtitle: { fontSize: "16px", lineHeight: 1.45 },
    // One button a row at every width; side by side, "Continue with Google" gets cut short.
    socialButtons: { gap: "10px", gridTemplateColumns: "1fr !important" },
    socialButtonsBlockButton: {
      height: "52px",
      borderRadius: "999px",
      // Clerk draws its own hairline and shadow; these replace them with the site's ink outline.
      border: "2px solid #121212 !important",
      boxShadow: "none !important",
      color: "#121212",
      "&:hover": { backgroundColor: "#ffd23f" },
    },
    socialButtonsBlockButtonText: { fontSize: "16px", fontWeight: 800, color: "#121212" },
    footer: { background: "#ffffff", borderRadius: "0 0 36px 36px" },
    footerActionText: { fontSize: "14px" },
    footerActionLink: { fontSize: "14px", fontWeight: 800, textDecoration: "underline" },
  },
} as const;

/** What the sign-in box says: whose gift it is, and which account to use. */
function signInWords(gift: GiftPreview) {
  const claimed = gift.status === "claimed";
  const title = claimed ? "Sign in to Chatterbox" : `Claim your gift from ${gift.fromName}`;
  const subtitle = claimed
    ? "Use the account you claimed this gift with."
    : "Sign in with the account you use, or will use, in the Chatterbox app. Your year goes on that account.";
  const start = { title, titleCombined: title, subtitle, subtitleCombined: subtitle };
  return {
    socialButtonsBlockButtonManyInView: "Continue with {{provider|titleize}}",
    signIn: { start: { ...start, actionText: "New to Chatterbox?", actionLink: "Make an account" } },
    signUp: { start: { ...start, actionText: "Used Chatterbox before?", actionLink: "Sign in" } },
  };
}

function ClaimSteps({ code, initial }: { code: string; initial: GiftPreview }) {
  const { isLoaded, isSignedIn, user } = useUser();
  const clerk = useClerk();
  const live: GiftPreview | undefined = useQuery(anyApi.gifts.preview, { code }) ?? undefined;
  const gift = live ?? initial;
  const claim = useMutation(anyApi.gifts.claim);
  const [claiming, setClaiming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const email = user?.primaryEmailAddress?.emailAddress;
  // Sign in with Apple can hide the person's email, leaving only Apple's relay address
  // (khpzfd7m84@privaterelay.appleid.com), which they've never seen and wouldn't recognise.
  const viaApple = email?.toLowerCase().endsWith("@privaterelay.appleid.com") ?? false;
  const account = viaApple ? "your Apple account" : (email ?? user?.fullName ?? "your account");

  function signIn() {
    const back = window.location.href;
    clerk.openSignIn({ forceRedirectUrl: back, signUpForceRedirectUrl: back });
  }

  async function claimIt() {
    setClaiming(true);
    setError(null);
    try {
      await claim({ code });
    } catch (caught) {
      setError(
        caught instanceof ConvexError && typeof caught.data === "string"
          ? caught.data
          : "We couldn’t claim it just now. Check your connection and try again.",
      );
    } finally {
      setClaiming(false);
    }
  }

  const switchAccount = isSignedIn && (
    <p className="text-center text-sm">
      Signed in {viaApple ? "with" : "as"} <strong className="font-extrabold break-all">{account}</strong>.{" "}
      <button type="button" onClick={() => clerk.signOut()} className="font-extrabold underline">
        Use another account
      </button>
    </p>
  );

  if (gift.status === "refunded") {
    return <Card title="This gift was refunded">So it can’t be claimed. Ask {gift.fromName} about it.</Card>;
  }

  if (gift.status === "claimed" && gift.mine) {
    return <Claimed gift={gift} account={account} viaApple={viaApple} />;
  }

  if (gift.status === "claimed") {
    return (
      <Card title="This gift has been claimed">
        <p>
          If it was you, sign in with the account you claimed it with.
        </p>
        {isSignedIn ? switchAccount : <Button onClick={signIn}>Sign in</Button>}
      </Card>
    );
  }

  return (
    <Card title="Claim your year">
      <p>
        Sign in with the account you use, or will use, in the Chatterbox app: Apple or Google. Your year starts today.
      </p>
      {error && (
        <p role="alert" className="rounded-[22px] bg-tangerine/15 px-4 py-3 font-bold">
          {error}
        </p>
      )}
      {!isLoaded ? (
        <Button disabled>Loading…</Button>
      ) : isSignedIn ? (
        <>
          <Button onClick={claimIt} disabled={claiming}>
            {claiming ? "Claiming…" : "Claim it"}
          </Button>
          {switchAccount}
        </>
      ) : (
        <Button onClick={signIn}>Sign in to claim</Button>
      )}
    </Card>
  );
}

function Claimed({ gift, account, viaApple }: { gift: GiftPreview; account: string; viaApple: boolean }) {
  const until = gift.until
    ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(gift.until)
    : null;
  return (
    <>
      <section className="flex flex-col gap-3 rounded-[36px] bg-leaf px-5.5 pt-6 pb-5.5 text-paper" aria-live="polite">
        <h2 className="font-display text-[26px] leading-[1.12] font-extrabold tracking-tight">
          {until ? "It’s yours" : "Turning it on…"}
        </h2>
        <p className="text-[17px]">
          {until
            ? `Chatterbox Plus is on for ${account} until ${until}.`
            : "This takes a few seconds. You can carry on and get the app."}
        </p>
      </section>
      <section className="flex flex-col gap-3 rounded-[36px] bg-paper px-5.5 pt-5.5 pb-5">
        <h2 className="font-display text-[22px] leading-[1.12] font-extrabold tracking-tight">Now get the app</h2>
        <p>
          Install Chatterbox on your iPhone and{" "}
          {viaApple ? "sign in with Apple, the same way you did here" : `sign in with the same account, ${account}`}. Your
          year will be waiting.
          Already have it? Open it and sign in.
        </p>
        <a
          href={appStoreFromGift()}
          className="mt-1 flex h-13 items-center justify-center rounded-full bg-ink text-[17px] font-extrabold text-paper hover:bg-cobalt"
        >
          Get Chatterbox on iPhone
        </a>
        <p className="text-sm">
          Already paying for Chatterbox through the App Store? Cancel it in Settings › your name › Subscriptions so you
          don’t pay twice. Your gift year carries on.
        </p>
      </section>
    </>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-[36px] bg-paper px-5.5 pt-6 pb-5.5">
      <h2 className="font-display text-[24px] leading-[1.12] font-extrabold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Button({ children, onClick, disabled }: { children: React.ReactNode; onClick?: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="mt-1 flex h-14 items-center justify-center rounded-full bg-ink text-[17px] font-extrabold text-paper hover:bg-cobalt disabled:opacity-60"
    >
      {children}
    </button>
  );
}

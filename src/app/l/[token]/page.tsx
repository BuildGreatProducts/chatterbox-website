import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Invites } from "@/components/Invites";
import { audioUrl, childLine, convexUrl, sharedChat } from "@/lib/shares";
import { Listen } from "./Listen";

// A chat a parent shared from the app: getchatterbox.app/l/<token>. Read fresh on every visit, never
// cached, so a stopped link stops at once. No cookies, no analytics.

/**
 * Messages, WhatsApp and Slack read these to draw the link card. They don't run JavaScript, so Next
 * renders the metadata into <head> for them rather than streaming it (see htmlLimitedBots).
 */
export async function generateMetadata({ params }: PageProps<"/l/[token]">): Promise<Metadata> {
  const { token } = await params;
  const chat = await sharedChat(token);
  const robots = { index: false, follow: false };
  if (chat === null) {
    return { title: "This chat isn’t shared any more", robots };
  }
  const title = `${childLine(chat)}, answered a question`;
  return {
    title: { absolute: title },
    description: chat.questionText,
    robots,
    openGraph: { title, description: chat.questionText, siteName: "Chatterbox", type: "website" },
    twitter: { card: "summary_large_image", title, description: chat.questionText },
  };
}

export default function SharedChatPage({ params }: PageProps<"/l/[token]">) {
  return (
    <main className="mx-auto flex w-full max-w-120 flex-col gap-3 px-4 pt-2 pb-12">
      <Suspense fallback={<Shell />}>
        <Chat params={params} />
      </Suspense>
      <Invites />
    </main>
  );
}

async function Chat({ params }: { params: PageProps<"/l/[token]">["params"] }) {
  const { token } = await params;
  const chat = await sharedChat(token);
  return (
    <>
      <Top from={chat ? (chat.sender ? `From ${chat.sender}, for ${chat.recipient}` : `For ${chat.recipient}`) : undefined} />
      {chat ? (
        <Listen token={token} chat={chat} audio={audioUrl(token)} convexUrl={convexUrl} />
      ) : (
        <section className="flex flex-col gap-3 rounded-[36px] bg-paper px-5.5 py-6">
          <h1 className="font-display text-[26px] leading-[1.12] font-extrabold tracking-tight">This chat isn’t shared any more</h1>
          <p>Whoever sent it has stopped the link. Ask them to send it again.</p>
        </section>
      )}
    </>
  );
}

function Top({ from }: { from?: string }) {
  return (
    <div className="flex h-11 items-center justify-between gap-3 px-2">
      <Link href="/" className="font-display text-base font-extrabold tracking-tight">
        chatterbox
      </Link>
      {from && <span className="text-right text-[13px] font-bold">{from}</span>}
    </div>
  );
}

/** Ships with the page while the chat loads: the same card, empty. */
function Shell() {
  return (
    <>
      <Top />
      <div className="h-105 rounded-[36px] bg-paper/60" aria-label="Loading the chat" />
    </>
  );
}

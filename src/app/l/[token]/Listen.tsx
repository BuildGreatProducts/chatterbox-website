"use client";

import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Pal } from "@/components/Pal";
import { childLine, type SharedChat } from "@/lib/shares";

const BARS = 34;

type Kind = "love" | "laugh" | "wow" | "note";

/** The player and the love sent back (6.4, 6.5). Plays straight away: no app, no sign-up. */
export function Listen({ token, chat, audio, convexUrl }: { token: string; chat: SharedChat; audio: string; convexUrl: string }) {
  const player = useRef<HTMLAudioElement>(null);
  const counted = useRef(false);
  const convex = useMemo(() => new ConvexHttpClient(convexUrl), [convexUrl]);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(chat.durationMs / 1000);
  const [sent, setSent] = useState(false);
  const [noteSent, setNoteSent] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // In the listener's own time zone, so it's worked out in the browser, and blank on the server.
  const when = useSyncExternalStore(
    noSubscription,
    () => new Date(chat.recordedAt).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }),
    () => "",
  );

  // The audio may have loaded its length before the page hydrated and missed onLoadedMetadata.
  useEffect(() => {
    const seconds = player.current?.duration;
    if (seconds && Number.isFinite(seconds)) setDuration(seconds);
  }, []);

  const bars = useMemo(() => resample(chat.levels, BARS), [chat.levels]);
  const progress = duration > 0 ? elapsed / duration : 0;
  const parent = chat.sender ?? "the family";

  function toggle() {
    const element = player.current;
    if (!element) return;
    if (!element.paused) {
      element.pause();
      return;
    }
    element.play().catch(() => setError("This chat won’t play right now. Try again in a moment."));
    if (!counted.current) {
      counted.current = true;
      convex.mutation(anyApi.shares.played, { token }).catch(() => {});
    }
  }

  function skip(seconds: number) {
    const element = player.current;
    if (element) element.currentTime = Math.min(Math.max(0, element.currentTime + seconds), duration);
  }

  async function react(kind: Kind) {
    setBusy(true);
    setError(null);
    try {
      await convex.mutation(anyApi.shares.react, kind === "note" ? { token, kind, note } : { token, kind });
      if (kind === "note") setNoteSent(true);
      else setSent(true);
    } catch (failure) {
      setError(messageOf(failure));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section aria-label="The chat" className="flex flex-col gap-3.5 rounded-[36px] bg-paper px-5.5 pt-6 pb-5.5">
        <div className="flex items-center gap-3.5">
          <Pal pal={chat.pal} showsLegs={false} className="w-18 flex-none" />
          <div>
            <p className="font-extrabold">{childLine(chat)}, was asked</p>
            <p className="min-h-5 text-sm">{when}</p>
          </div>
        </div>
        <h1 className="font-display text-[26px] leading-[1.12] font-extrabold tracking-tight">{chat.questionText}</h1>
        <div className="mt-1">
          <div className="flex h-14 items-center gap-1" aria-hidden="true">
            {bars.map((level, index) => (
              <span
                key={index}
                className={`min-w-0.5 flex-1 rounded-full ${(index + 0.5) / BARS <= progress ? "bg-tangerine" : "bg-mist"}`}
                style={{ height: `${Math.max(12, level * 100)}%` }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[13px] font-bold tabular-nums">
            <span>{clock(elapsed)}</span>
            <span>{clock(duration)}</span>
          </div>
        </div>
        <div className="flex items-center justify-center gap-6">
          <button type="button" aria-label="Back 10 seconds" onClick={() => skip(-10)} className="size-12 rounded-full text-sm font-extrabold hover:bg-sunny">
            −10
          </button>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={toggle} className="flex size-18 items-center justify-center rounded-full bg-ink text-paper hover:bg-cobalt">
            {playing ? (
              <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.5" fill="currentColor" /><rect x="14" y="4" width="4" height="16" rx="1.5" fill="currentColor" /></svg>
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
            )}
          </button>
          <button type="button" aria-label="Forward 10 seconds" onClick={() => skip(10)} className="size-12 rounded-full text-sm font-extrabold hover:bg-sunny">
            +10
          </button>
        </div>
        <audio
          ref={player}
          src={audio}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => {
            const seconds = event.currentTarget.duration;
            if (Number.isFinite(seconds)) setDuration(seconds);
          }}
        />
      </section>

      {sent ? (
        <section aria-live="polite" className="flex flex-col gap-3 rounded-[28px] bg-leaf p-4">
          <p className="flex items-center gap-2.5 text-[17px] font-extrabold">
            <LoveIcon size={28} />
            {noteSent ? `Note sent to ${parent}` : `Love sent to ${parent}`}
          </p>
          {!noteSent && (
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                if (note.trim()) void react("note");
              }}
            >
              <label htmlFor="note" className="sr-only">Add a note for {parent}</label>
              <input
                id="note"
                value={note}
                maxLength={280}
                onChange={(event) => setNote(event.target.value)}
                placeholder={`Add a note for ${parent}`}
                className="h-12 min-w-0 flex-1 rounded-full bg-paper px-4 text-base placeholder:text-ink/60"
              />
              <button type="submit" disabled={busy || !note.trim()} className="h-12 flex-none rounded-full bg-ink px-4.5 font-extrabold text-paper disabled:opacity-50">
                Send
              </button>
            </form>
          )}
        </section>
      ) : (
        <>
          <p className="mx-2 mt-2.5 font-extrabold">Send {chat.childName ?? "them"} some love</p>
          <div className="grid grid-cols-3 gap-2">
            <Reaction label="Love it" disabled={busy} onClick={() => react("love")} icon={<LoveIcon />} />
            <Reaction
              label="Ha ha"
              disabled={busy}
              onClick={() => react("laugh")}
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#FFD23F" stroke="#121212" strokeWidth="2" /><path d="M7.5 13h9a4.5 4.5 0 0 1-9 0z" fill="#121212" /><path d="M8 9.5l2 1-2 1M16 9.5l-2 1 2 1" fill="none" stroke="#121212" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              }
            />
            <Reaction
              label="Wow"
              disabled={busy}
              onClick={() => react("wow")}
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#12A86B" stroke="#121212" strokeWidth="2" /><circle cx="9" cy="10" r="1.4" fill="#121212" /><circle cx="15" cy="10" r="1.4" fill="#121212" /><circle cx="12" cy="15.5" r="2.2" fill="#121212" /></svg>
              }
            />
          </div>
          <p className="mx-3 text-center text-sm">Only {parent} sees what you send. No sign-up needed.</p>
        </>
      )}
      {error && (
        <p role="alert" className="mx-3 text-center text-sm font-bold">
          {error}
        </p>
      )}
    </>
  );
}

const noSubscription = () => () => {};

function Reaction({ label, icon, disabled, onClick }: { label: string; icon: React.ReactNode; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="flex h-16 flex-col items-center justify-center gap-0.5 rounded-3xl bg-paper text-[15px] font-extrabold hover:bg-paper/70 disabled:opacity-60"
    >
      {icon}
      {label}
    </button>
  );
}

function LoveIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="flex-none">
      <path d="M12 20.5s-8-4.7-8-10.3A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 8 2.6c0 5.6-8 10.3-8 10.3z" fill="#FF8EC7" stroke="#121212" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

/** The recording's loudness levels, squeezed or stretched to a fixed number of bars, 0 to 1. */
function resample(levels: number[], count: number): number[] {
  if (levels.length === 0) return Array(count).fill(0.3);
  const peak = Math.max(...levels, 0.01);
  return Array.from({ length: count }, (_, index) => {
    const from = Math.floor((index * levels.length) / count);
    const to = Math.max(from + 1, Math.floor(((index + 1) * levels.length) / count));
    return Math.max(...levels.slice(from, Math.min(to, levels.length))) / peak;
  });
}

function clock(seconds: number): string {
  const whole = Math.max(0, Math.round(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

/** Errors the backend throws on purpose carry a message meant for people; anything else gets a general one. */
function messageOf(failure: unknown): string {
  const data = (failure as { data?: unknown }).data;
  return typeof data === "string" ? data : "That didn’t send. Check your connection and try again.";
}

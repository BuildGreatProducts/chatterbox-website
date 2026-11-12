// One of the four Shape Pals, drawn from the app's artwork in a 200-unit-wide space.
// The full pal stands on legs (200 × 216); `showsLegs={false}` draws just the head (200 × 190).

export type PalName = "bloop" | "tri" | "squish" | "arch";
export type Mood = "happy" | "wow";

const colors: Record<PalName, string> = {
  bloop: "#2340ff",
  tri: "#ff5b24",
  squish: "#12a86b",
  arch: "#ff8ec7",
};

const INK = "#121212";
const PAPER = "#ffffff";

type PalProps = {
  pal: PalName;
  mood?: Mood;
  /** Overrides the pal's own colour. On a card in the pal's own colour, every pal is Sunny. */
  bodyColor?: string;
  showsLegs?: boolean;
  /** A small idle hop, off when Reduce Motion is on. */
  bounces?: boolean;
  /** Offsets the hop so a row of pals doesn't move in step. */
  hopDelay?: string;
  className?: string;
  /** A fixed width in pixels, for places that can't size an SVG with CSS (the link preview image). */
  width?: number;
};

export function Pal({ pal, mood = "happy", bodyColor, showsLegs = true, bounces = false, hopDelay, className, width }: PalProps) {
  const fill = bodyColor ?? colors[pal];
  // Mouths are white on Cobalt Bloop, Ink everywhere else.
  const line = pal === "bloop" && !bodyColor ? PAPER : INK;

  return (
    <svg
      viewBox={`0 0 200 ${showsLegs ? 216 : 190}`}
      width={width}
      height={width && (width * (showsLegs ? 216 : 190)) / 200}
      aria-hidden="true"
      className={className}
    >
      {showsLegs && (
        <g fill={INK}>
          <rect x="70" y="160" width="12" height="36" rx="6" />
          <rect x="118" y="160" width="12" height="36" rx="6" />
          <ellipse cx="72" cy="198" rx="16" ry="8" />
          <ellipse cx="128" cy="198" rx="16" ry="8" />
        </g>
      )}
      <g className={bounces ? "animate-hop" : undefined} style={hopDelay ? { animationDelay: hopDelay } : undefined}>
        <Body pal={pal} fill={fill} />
        {pal === "tri" ? <TriFace mood={mood} line={line} /> : <TwoEyedFace mood={mood} line={line} eyeY={pal === "arch" ? 100 : 82} />}
      </g>
    </svg>
  );
}

function Body({ pal, fill }: { pal: PalName; fill: string }) {
  switch (pal) {
    case "bloop":
      return <circle cx="100" cy="92" r="84" fill={fill} />;
    case "tri":
      // Tri's soft corners come from a thick round-joined stroke in the body colour.
      return <path d="M100 26 L180 166 L20 166 Z" fill={fill} stroke={fill} strokeWidth="18" strokeLinejoin="round" />;
    case "squish":
      return <rect x="18" y="10" width="164" height="164" rx="52" fill={fill} />;
    case "arch":
      return <path d="M16 176 L16 96 A84 84 0 0 1 184 96 L184 176 Z" fill={fill} />;
  }
}

function TwoEyedFace({ mood, line, eyeY }: { mood: Mood; line: string; eyeY: number }) {
  const look = mood === "happy" ? { x: 3.3, y: 2.2 } : { x: 0, y: 0 };
  const mouthY = eyeY + 33;
  return (
    <>
      {[73.6, 126.4].map((x) => (
        <g key={x}>
          <circle cx={x} cy={eyeY} r="16.5" fill={PAPER} />
          <circle cx={x + look.x} cy={eyeY + look.y} r="8.2" fill={INK} />
        </g>
      ))}
      {mood === "happy" ? (
        <path d={`M80.2 ${mouthY} Q100 ${mouthY + 26} 119.8 ${mouthY}`} fill="none" stroke={line} strokeWidth="6.6" strokeLinecap="round" />
      ) : (
        <ellipse cx="100" cy={eyeY + 37.4} rx="9.9" ry="12.1" fill={INK} />
      )}
    </>
  );
}

function TriFace({ mood, line }: { mood: Mood; line: string }) {
  const pupil = mood === "happy" ? { x: 94, y: 106 } : { x: 100, y: 112 };
  return (
    <>
      <circle cx="100" cy="112" r="27" fill={PAPER} />
      <circle cx={pupil.x} cy={pupil.y} r="13" fill={INK} />
      <circle cx={pupil.x + 4} cy={pupil.y - 5} r="4" fill={PAPER} />
      {mood === "happy" ? (
        <path d="M82 148 Q100 170 118 148" fill="none" stroke={line} strokeWidth="6" strokeLinecap="round" />
      ) : (
        <ellipse cx="100" cy="152" rx="9" ry="11" fill={INK} />
      )}
    </>
  );
}

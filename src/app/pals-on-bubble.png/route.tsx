import { palsRow } from "@/lib/og";

// The pals for a Bubble card, with Arch in Sunny. The gift email carries a copy of this picture:
// see ../toddler-talk/convex/lib/giftEmailArt.ts for how to refresh it.

export function GET() {
  return palsRow("#ffd23f");
}

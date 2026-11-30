import { ImageResponse } from "next/og";
import { Pal } from "@/components/Pal";
import { giftPreview } from "@/lib/gifts";
import { inline, ogFonts, ogSize } from "@/lib/og";

// The picture on a gift link's card in Messages and WhatsApp: who it's from, and the Shape Pals.

export const alt = "The Shape Pals, and a gift of a year of Chatterbox";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const [gift, fonts] = await Promise.all([giftPreview(code).catch(() => null), ogFonts()]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 44, padding: "0 88px", background: "#ff8ec7", color: "#121212", fontFamily: "Figtree" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 16 }}>
          {inline(<Pal pal="bloop" showsLegs={false} width={150} />)}
          {inline(<Pal pal="tri" showsLegs={false} width={124} />)}
          {inline(<Pal pal="squish" showsLegs={false} width={138} />)}
          {inline(<Pal pal="arch" showsLegs={false} width={138} bodyColor="#ffd23f" />)}
        </div>
        <div style={{ fontFamily: "Unbounded", fontSize: 68, lineHeight: 1.1, letterSpacing: "-0.02em", maxWidth: 980 }}>
          {gift ? `${gift.fromName} gave you a year of Chatterbox` : "A year of Chatterbox"}
        </div>
        <div style={{ display: "flex", alignSelf: "flex-start", alignItems: "center", height: 76, padding: "0 34px", borderRadius: 38, background: "#121212", color: "#ffffff", fontSize: 34 }}>
          Open your gift
        </div>
        <div style={{ position: "absolute", top: 44, right: 56, fontFamily: "Unbounded", fontSize: 30 }}>chatterbox</div>
      </div>
    ),
    { ...size, fonts },
  );
}

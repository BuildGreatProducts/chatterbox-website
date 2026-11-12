import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { cloneElement, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import { Pal } from "@/components/Pal";
import { childLine, sharedChat } from "@/lib/shares";

// The picture on the link card in Messages and WhatsApp (6.3): the child's pal and who answered.
// The question itself goes in the card's caption, from the page's description.

export const alt = "A Shape Pal, and a question a child answered on Chatterbox";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/unbounded-latin-800-normal.woff")),
  readFile(join(process.cwd(), "assets/fonts/figtree-latin-700-normal.woff")),
]);

export default async function Image({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [chat, [unbounded, figtree]] = await Promise.all([sharedChat(token), fonts]);
  const seconds = chat ? Math.max(1, Math.round(chat.durationMs / 1000)) : 0;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: "0 88px", background: "#ffd23f", color: "#121212", fontFamily: "Figtree" }}>
        {inline(<Pal pal={chat?.pal ?? "bloop"} showsLegs={false} width={380} />)}
        <div style={{ display: "flex", flexDirection: "column", gap: 36, flex: 1 }}>
          <div style={{ fontFamily: "Unbounded", fontSize: 64, lineHeight: 1.12, letterSpacing: "-0.02em" }}>
            {chat ? `${childLine(chat)}, answered a question` : "A chat from Chatterbox"}
          </div>
          {chat && (
            <div style={{ display: "flex", alignSelf: "flex-start", alignItems: "center", gap: 14, height: 76, padding: "0 34px", borderRadius: 38, background: "#121212", color: "#ffffff", fontSize: 34 }}>
              <svg width="30" height="30" viewBox="0 0 24 24">
                <path d="M7 4.5v15l12-7.5z" fill="#ffffff" />
              </svg>
              {`Listen · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`}
            </div>
          )}
        </div>
        <div style={{ position: "absolute", top: 44, right: 56, fontFamily: "Unbounded", fontSize: 30 }}>chatterbox</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Unbounded", data: unbounded, weight: 800, style: "normal" },
        { name: "Figtree", data: figtree, weight: 700, style: "normal" },
      ],
    },
  );
}

/**
 * The image renderer only understands plain SVG elements, so the site's Pal component (built from
 * smaller components) is unrolled into them first. The drawing stays in one place.
 */
function inline(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return node.map(inline);
  if (!isValidElement(node)) return node;
  const { props } = node as ReactElement<{ children?: ReactNode }>;
  const type: unknown = node.type;
  if (typeof type === "function") return inline((type as (props: unknown) => ReactNode)(props));
  if (type === Fragment) return inline(props.children);
  return cloneElement(node, undefined, inline(props.children));
}

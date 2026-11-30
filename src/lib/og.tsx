import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { cloneElement, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import { Pal } from "@/components/Pal";

// Shared by the pictures this site draws: link previews (opengraph-image.tsx under /l and /g) and the pals row.

export const ogSize = { width: 1200, height: 630 };

const files = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/unbounded-latin-800-normal.woff")),
  readFile(join(process.cwd(), "assets/fonts/figtree-latin-700-normal.woff")),
]);

export async function ogFonts() {
  const [unbounded, figtree] = await files;
  return [
    { name: "Unbounded", data: unbounded, weight: 800 as const, style: "normal" as const },
    { name: "Figtree", data: figtree, weight: 700 as const, style: "normal" as const },
  ];
}

/**
 * The image renderer only understands plain SVG elements, so the site's Pal component (built from
 * smaller components) is unrolled into them first. The drawing stays in one place.
 */
export function inline(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return node.map(inline);
  if (!isValidElement(node)) return node;
  const { props } = node as ReactElement<{ children?: ReactNode }>;
  const type: unknown = node.type;
  if (typeof type === "function") return inline((type as (props: unknown) => ReactNode)(props));
  if (type === Fragment) return inline(props.children);
  return cloneElement(node, undefined, inline(props.children));
}

/**
 * The four Shape Pals in a row on a clear background, as a PNG, for places that can only take a
 * picture: Clerk's sign-in box and the gift email. On a Bubble card, pass Sunny for Arch, who is
 * Bubble too and would vanish.
 */
export function palsRow(archColor?: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 20 }}>
        {inline(<Pal pal="bloop" showsLegs={false} width={150} />)}
        {inline(<Pal pal="tri" showsLegs={false} width={124} />)}
        {inline(<Pal pal="squish" showsLegs={false} width={138} />)}
        {inline(<Pal pal="arch" bodyColor={archColor} showsLegs={false} width={138} />)}
      </div>
    ),
    { width: 640, height: 152 },
  );
}

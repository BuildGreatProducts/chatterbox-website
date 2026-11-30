import { palsRow } from "@/lib/og";

// The picture at the top of the sign-in box on a gift's page. Clerk takes a logo as an image URL,
// so this draws one from the site's own Pal component.

export function GET() {
  return palsRow();
}

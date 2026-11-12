import type { Metadata } from "next";
import { Figtree, Unbounded } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// next/font serves both from this site, so visitors' browsers never call Google.
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Link cards (the shared chat's picture) need absolute URLs.
  metadataBase: new URL("https://getchatterbox.app"),
  title: {
    default: "Chatterbox: one little question a day",
    template: "%s · Chatterbox",
  },
  description: site.description,
  openGraph: {
    title: "Chatterbox: one little question a day",
    description: site.description,
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${unbounded.variable} ${figtree.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}

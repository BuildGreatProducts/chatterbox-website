import Link from "next/link";

type Current = "home" | "privacy" | "terms" | "support";

const homeLinks = [
  { href: "/#how", label: "How it works" },
  { href: "/#pals", label: "The Shape Pals" },
  { href: "/#private", label: "Privacy" },
  { href: "/#pricing", label: "Pricing" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy", page: "privacy" },
  { href: "/terms", label: "Terms", page: "terms" },
  { href: "/support", label: "Support", page: "support" },
] as const;

export function SiteHeader({ current }: { current: Current }) {
  return (
    <header className="bg-sunny px-6">
      <nav
        aria-label="Main"
        className="mx-auto flex min-h-22 max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3"
      >
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
          chatterbox
        </Link>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-1 font-bold">
          {current === "home"
            ? homeLinks.map((link) => (
                <Link key={link.href} href={link.href} className="hidden py-3 hover:text-cobalt lg:inline">
                  {link.label}
                </Link>
              ))
            : legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current === link.page ? "page" : undefined}
                  className="py-3 underline-offset-[6px] hover:text-cobalt aria-[current=page]:underline aria-[current=page]:decoration-[3px]"
                >
                  {link.label}
                </Link>
              ))}
          <Link
            href="/#get"
            className="inline-flex min-h-12 items-center rounded-full bg-ink px-5.5 font-extrabold text-paper hover:bg-cobalt"
          >
            Get the app
          </Link>
        </div>
      </nav>
    </header>
  );
}

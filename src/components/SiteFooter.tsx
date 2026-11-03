import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-6 pt-14 pb-12 text-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-x-12 gap-y-8">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
          <span className="font-display text-[26px] font-extrabold tracking-tight text-sunny">chatterbox</span>
          <p className="text-[15px] leading-relaxed text-paper/80">{site.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2 font-bold">
          <Link href="/privacy" className="py-3 underline underline-offset-4 hover:text-sunny">
            Privacy policy
          </Link>
          <Link href="/terms" className="py-3 underline underline-offset-4 hover:text-sunny">
            Terms of use
          </Link>
          <a href={`mailto:${site.supportEmail}`} className="py-3 underline underline-offset-4 hover:text-sunny">
            Contact support
          </a>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-paper/20 pt-6 text-sm text-paper/75">
        © {site.copyrightYear} {site.companyName}. Shape Pals and Chatterbox are trademarks of {site.companyName}.
      </p>
    </footer>
  );
}

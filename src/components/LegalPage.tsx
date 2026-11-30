import { Pal, type PalName } from "@/components/Pal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Eyebrow } from "@/components/Type";
import { site } from "@/lib/site";

// The privacy policy, terms and support page share one layout: a Sunny title band with a summary
// card, then the full text beside an "On this page" list.

export type LegalSection = {
  id: string;
  title: string;
  /** Shorter label for the "On this page" list, when the title is long. */
  navLabel?: string;
  /** Draws the section as a Sunny card, for the contact details at the end. */
  highlight?: boolean;
  body: React.ReactNode;
};

const bulletColors = ["bg-cobalt", "bg-tangerine", "bg-leaf", "bg-bubble", "bg-ink"];

export function LegalPage({
  page,
  eyebrow,
  title,
  pal,
  lead,
  summaryTitle = "The short version",
  shortVersion,
  sections,
}: {
  page: "privacy" | "terms" | "support";
  eyebrow: string;
  title: string;
  pal: PalName;
  /** The line under the title. The legal pages say when they were last updated. */
  lead?: React.ReactNode;
  summaryTitle?: string;
  shortVersion: React.ReactNode[];
  sections: LegalSection[];
}) {
  return (
    <>
      <SiteHeader current={page} />
      <main className="bg-paper">
        <section className="bg-sunny px-6 pt-10 pb-18">
          <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8">
            <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-4.5">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1 className="max-w-[14em] font-display text-[clamp(38px,5vw,68px)] leading-[1.04] font-extrabold tracking-[-0.035em]">
                {title}
              </h1>
              <p className="font-bold">{lead ?? `Last updated ${site.legalUpdated}`}</p>
            </div>
            <Pal pal={pal} className="w-[150px] flex-none" />
          </div>
          <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-5 rounded-[32px] bg-paper p-[clamp(24px,3vw,40px)]">
            <h2 className="font-display text-2xl font-bold tracking-tight">{summaryTitle}</h2>
            <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
              {shortVersion.map((point, index) => (
                <li key={index} className="flex gap-3.5 text-[17px] leading-normal [&_a]:font-bold [&_a]:underline [&_a]:underline-offset-2">
                  <span aria-hidden="true" className={`mt-1.5 size-3.5 flex-none rounded-full ${bulletColors[index % bulletColors.length]}`} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="px-6 pt-18 pb-28">
          <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-x-18 gap-y-12">
            <nav aria-label="On this page" className="flex min-w-0 flex-[1_1_240px] flex-col text-[15px] font-bold">
              <p className="mb-2.5 text-[13px] font-black tracking-[0.08em] uppercase">On this page</p>
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`} className="border-b border-hairline py-2.5 hover:text-cobalt">
                  {section.navLabel ?? section.title}
                </a>
              ))}
            </nav>
            <article className="flex max-w-[760px] min-w-0 flex-[999_1_560px] flex-col gap-14 text-[17px] leading-[1.7] [&_a]:font-bold [&_a]:text-cobalt [&_a]:underline [&_a]:underline-offset-2 [&_li]:pl-1 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={`flex flex-col gap-3.5 ${section.highlight ? "rounded-[28px] bg-sunny p-8 [&_a]:text-ink" : ""}`}
                >
                  <h2 className="font-display text-[26px] leading-tight font-bold tracking-tight">{section.title}</h2>
                  {section.body}
                </section>
              ))}
            </article>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

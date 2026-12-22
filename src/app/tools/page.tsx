import type { Metadata } from "next";

import { PageHero, pageMeta } from "@/components/site/page-hero";
import { CardLink, CtaBand, JsonLd } from "@/components/site/ui";
import { TOOLS } from "@/content/tools";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/tools",
  "Free Transport Tools: Bilty, Bills, Trip Sheets, Calculators",
  "Free online tools for transporters, taxi operators, rental businesses and schools: bilty, transport bill, trip sheet, rental agreement, salary slip, log book and fee receipt, as PDFs.",
);

export default function ToolsPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ name: "Free tools", href: "/tools" }]}
        title="Free tools for people who run vehicles"
        lede="The papers a fleet produces every day, without the Word file. Fill in a form, see the document take shape, download the PDF. No sign-up, and nothing you type leaves your browser."
      />
      <section aria-labelledby="tools-title" className="py-16 md:py-24">
        <div className="wrap">
          <h2 id="tools-title" className="display-3">
            Document makers
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.filter((t) => !t.calc).map((t) => (
              <CardLink key={t.slug} href={`/tools/${t.slug}`} kicker={t.kicker} title={t.name} body={t.blurb} />
            ))}
          </div>
          <h2 className="display-3 mt-16">Calculators</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.filter((t) => t.calc).map((t) => (
              <CardLink key={t.slug} href={`/tools/${t.slug}`} kicker={t.kicker} title={t.name} body={t.blurb} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Paper is the start. Tracking is the rest."
        body="When you want the trips, kilometres and timings recorded for you, see what Ashwa does with a GPS device in each vehicle."
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Free transport document tools",
          itemListElement: TOOLS.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: t.name,
            url: `${SITE_URL}/tools/${t.slug}`,
          })),
        }}
      />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { pageMeta } from "@/components/site/page-hero";
import { Breadcrumbs, CardLink, FaqList, JsonLd } from "@/components/site/ui";
import { AfterDownload } from "@/components/tools/after-download";
import { ToolLoader } from "@/components/tools/tool-loader";
import { articles } from "@/content";
import { TOOLS, TOOL_GUIDES, getTool } from "@/content/tools";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getTool((await params).slug);
  return tool ? pageMeta(`/tools/${tool.slug}`, tool.seo.title, tool.seo.description) : {};
}

export default async function ToolPage({ params }: Props) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();
  const guides = articles.filter((a) => TOOL_GUIDES[tool.slug]?.includes(a.slug));
  const others = TOOLS.filter((t) => t.slug !== tool.slug);

  return (
    <main>
      <section className="pt-28 md:pt-36 print:hidden">
        <div className="wrap pb-10 md:pb-14">
          <Breadcrumbs
            items={[
              { name: "Free tools", href: "/tools" },
              { name: tool.name, href: `/tools/${tool.slug}` },
            ]}
          />
          <h1 className="display-page mt-8 max-w-4xl">{tool.h1}</h1>
          <p className="lede mt-5 max-w-2xl">{tool.lede}</p>
        </div>
      </section>

      <section aria-label={tool.name} className="pb-20 md:pb-28 print:p-0">
        <div className="wrap print:max-w-none print:p-0">
          <ToolLoader slug={tool.slug} />
          <AfterDownload slug={tool.slug} name={tool.name} />
        </div>
      </section>

      <div className="print:hidden">
        <section aria-labelledby="product-title" className="on-ink grid-lines">
          <div className="wrap flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
            <div className="max-w-2xl">
              <h2 id="product-title" className="display-3">
                {tool.product.body}
              </h2>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href={tool.product.href}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#f4efe4] px-6 font-medium text-ink transition-colors hover:bg-white"
            >
              See {tool.product.label.toLowerCase()}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-[#cf2f1a]"
            >
              Book a demo
            </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="about-title" className="py-20 md:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 id="about-title" className="display-2">
              {tool.about.title}
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              {tool.about.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="parts-title" className="border-y border-border bg-card py-20 md:py-28">
          <div className="wrap">
            <h2 id="parts-title" className="display-2 max-w-3xl">
              {tool.calc?.partsTitle ?? "What goes on it"}
            </h2>
            <ul className="mt-12 grid gap-x-16 lg:grid-cols-2">
              {tool.parts.map((p) => (
                <li key={p.title} className="grid gap-2 border-t border-border py-6 sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-6">
                  <h3 className="font-display text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="steps-title" className="py-20 md:py-28">
          <div className="wrap">
            <h2 id="steps-title" className="display-2 max-w-3xl">
              {tool.calc?.stepsTitle ?? "How to make it"}
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {tool.steps.map((s, i) => (
                <li key={s} className="border-t-2 border-foreground pt-6">
                  <span className="font-display text-5xl font-semibold tracking-tight text-primary">{i + 1}</span>
                  <p className="mt-5 text-lg leading-relaxed">{s}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="py-20 md:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 id="faq-title" className="display-2">
              Common questions
            </h2>
            <FaqList faqs={tool.faqs} />
          </div>
        </section>

        <section aria-labelledby="guides-title" className="border-t border-border py-16 md:py-24">
          <div className="wrap">
            <h2 id="guides-title" className="display-3">
              Guides to read next
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {guides.map((a) => (
                <CardLink key={a.slug} href={`/resources/${a.slug}`} kicker={a.category} title={a.title} body={a.description} />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="more-title" className="border-t border-border py-16 md:py-24">
          <div className="wrap">
            <h2 id="more-title" className="display-3">
              More free tools
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((t) => (
                <CardLink key={t.slug} href={`/tools/${t.slug}`} kicker={t.kicker} title={t.name} body={t.blurb} />
              ))}
            </div>
          </div>
        </section>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: tool.name,
          description: tool.seo.description,
          url: `${SITE_URL}/tools/${tool.slug}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any (web browser)",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          provider: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: tool.h1,
          step: tool.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
        }}
      />
    </main>
  );
}

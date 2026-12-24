"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { track } from "@/components/site/analytics";
import { CONTACT } from "@/lib/site";

/** Shown once the visitor has downloaded a document: the one moment they have finished the job they came for. */
export function AfterDownload({ slug, name }: { slug: string; name: string }) {
  const [shown, setShown] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const show = () => setShown(true);
    addEventListener("ashwa:pdf", show);
    return () => removeEventListener("ashwa:pdf", show);
  }, []);
  useEffect(() => {
    if (shown) box.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [shown]);

  if (!shown) return null;
  const text = `Hi Ashwa, I used your ${name.toLowerCase()} on ashwa.io. I run vehicles and want to see how Ashwa can do this for me.`;
  return (
    <div
      ref={box}
      role="status"
      className="mt-8 flex flex-col gap-5 rounded-xl border border-border bg-card p-6 shadow-lift sm:flex-row sm:items-center sm:justify-between print:hidden"
    >
      <div className="max-w-xl">
        <p className="font-display text-lg font-semibold tracking-tight">Doing this by hand each time?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Tell us how many vehicles you run. We will show you what Ashwa can take off your desk.
        </p>
      </div>
      <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
        <a
          href={`${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`}
          target="_blank"
          rel="noopener"
          onClick={() => track("tool_cta", { tool: slug, via: "whatsapp" })}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-[#cf2f1a]"
        >
          Ask on WhatsApp
        </a>
        <Link
          href="/demo"
          onClick={() => track("tool_cta", { tool: slug, via: "demo" })}
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-foreground/20 px-5 text-sm font-medium transition-colors hover:border-foreground"
        >
          Book a demo
        </Link>
      </div>
    </div>
  );
}

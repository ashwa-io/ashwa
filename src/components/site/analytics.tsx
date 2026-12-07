"use client";

import Script from "next/script";
import { useEffect } from "react";

import { GA_ID } from "@/lib/site";

/** Send a GA4 event. Does nothing until GA_ID is set and the script has loaded. */
export const track = (event: string, params?: Record<string, string>) => {
  (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", event, params ?? {});
};

/** Google Analytics 4, loaded once the browser is idle so it never competes with the page. */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    // One listener for every "Book a demo" link on the site.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href="/demo"]');
      if (a) track("demo_click", { from: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script id="ga-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
    </>
  );
}

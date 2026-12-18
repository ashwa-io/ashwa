"use client";

import { useEffect } from "react";

import { GA_ID } from "@/lib/site";

type Tagged = { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

/** Send a GA4 event. Queued until the Google script has loaded. */
export const track = (event: string, params?: Record<string, string>) => {
  (window as unknown as Tagged).gtag?.("event", event, params ?? {});
};

// How long a visitor who never scrolls, taps or types waits before the script loads anyway.
const QUIET_MS = 6000;
const WAKE = ["pointerdown", "keydown", "scroll", "touchstart"];

/**
 * Google Analytics 4. The script is the heaviest thing on the page, so it loads on the
 * visitor's first scroll, tap or key press, or after a few quiet seconds, never during page load.
 */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const w = window as unknown as Tagged;
    const queue = (w.dataLayer ??= []);
    // gtag.js reads the `arguments` object itself, so this cannot be a rest parameter.
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      queue.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", GA_ID);

    const load = () => {
      clearTimeout(timer);
      WAKE.forEach((e) => removeEventListener(e, load));
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
    };
    const timer = setTimeout(load, QUIET_MS);
    WAKE.forEach((e) => addEventListener(e, load, { once: true, passive: true }));

    // One listener for every "Book a demo" link on the site.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href="/demo"]');
      if (a) track("demo_click", { from: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(timer);
      WAKE.forEach((e) => removeEventListener(e, load));
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}

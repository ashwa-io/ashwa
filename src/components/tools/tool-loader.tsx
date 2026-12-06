"use client";

import dynamic from "next/dynamic";

/** One chunk per tool: a page downloads only the document it shows. */
const TOOLS = {
  "bilty-format": dynamic(() => import("./defs/bilty")),
  "transport-bill-format": dynamic(() => import("./defs/transport-bill")),
  "trip-sheet-format": dynamic(() => import("./defs/trip-sheet")),
  "vehicle-rental-agreement-format": dynamic(() => import("./defs/rental-agreement")),
  "driver-salary-slip-format": dynamic(() => import("./defs/salary-slip")),
  "vehicle-log-book-format": dynamic(() => import("./defs/log-book")),
  "vehicle-inspection-checklist": dynamic(() => import("./defs/inspection-checklist")),
  "school-bus-fee-receipt": dynamic(() => import("./defs/school-fee-receipt")),
  "school-bus-fee-structure": dynamic(() => import("./defs/school-fee-structure")),
};

export function ToolLoader({ slug }: { slug: string }) {
  const Tool = TOOLS[slug as keyof typeof TOOLS];
  return Tool ? <Tool /> : null;
}

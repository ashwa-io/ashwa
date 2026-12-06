import type { ReactNode } from "react";

import { Stamp } from "./stamp";

/** Everything a tool is: its form, its sample data and the document it draws. */
export type Values = Record<string, string>;
export type Rows = Record<string, Values[]>;

export interface Field {
  key: string;
  label: string;
  type?: "text" | "number" | "date" | "time" | "textarea" | "select";
  options?: string[];
  /** Takes the full row in the form. */
  wide?: boolean;
  when?: (v: Values) => boolean;
}

export interface Section {
  title: string;
  fields: Field[];
  when?: (v: Values) => boolean;
}

export interface TableDef {
  key: string;
  title: string;
  /** Label of the add button, e.g. "Add item". */
  add: string;
  columns: Field[];
  when?: (v: Values) => boolean;
}

export interface DocProps {
  v: Values;
  t: Rows;
  logo: string;
  paid: boolean;
  /** True right after the visitor marks the document paid: the stamp slams down. */
  slam: boolean;
}

export interface ToolDef {
  slug: string;
  /** PDF file name, built from the values. */
  file: (v: Values) => string;
  sections: Section[];
  tables?: TableDef[];
  /** How many sections come before the tables in the form. Default: all of them. */
  tablesAfter?: number;
  /** Starting values for selects and counters. */
  defaults?: Values;
  /** Shown as placeholders in the form and as the preview until the visitor types. */
  sample: { v: Values; t?: Rows };
  /** Label of the paid switch; omit for documents that are never stamped. */
  paid?: string;
  Doc: (props: DocProps) => ReactNode;
}

/** The letterhead block every tool starts with. */
export const company = (title: string, sample: [string, string, string, string]): { section: Section; sample: Values } => ({
  section: {
    title,
    fields: [
      { key: "co", label: "Business name", wide: true },
      { key: "coAddr", label: "Address", type: "textarea" },
      { key: "coPhone", label: "Phone" },
      { key: "coGst", label: "GSTIN (optional)" },
    ],
  },
  sample: { co: sample[0], coAddr: sample[1], coPhone: sample[2], coGst: sample[3] },
});

export const num = (s?: string) => {
  const n = parseFloat((s ?? "").replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export const inr = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** 2026-12-06 becomes 06 Dec 2026. Anything else is shown as typed. */
export const day = (s?: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s ?? "");
  return m ? `${m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}` : (s ?? "");
};

const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
const two = (n: number) => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : ""));
const three = (n: number) =>
  (n >= 100 ? ONES[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " : "") : "") + two(n % 100);

/** Amount in words, Indian system: lakh and crore. */
export const words = (amount: number) => {
  const r = Math.floor(amount);
  const paise = Math.round((amount - r) * 100);
  const parts = [
    [Math.floor(r / 1e7), " Crore"],
    [Math.floor(r / 1e5) % 100, " Lakh"],
    [Math.floor(r / 1e3) % 100, " Thousand"],
    [r % 1000, ""],
  ]
    .filter(([n]) => n)
    .map(([n, unit]) => three(n as number) + unit);
  return `Rupees ${parts.join(" ") || "Zero"}${paise ? ` and ${two(paise)} Paise` : ""} Only`;
};

const LABEL = "text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#8a8474]";

/** Letterhead on the left, document title and its numbers on the right. */
export function Head({
  v,
  logo,
  title,
  meta,
}: {
  v: Values;
  logo: string;
  title: string;
  meta: [string, string | undefined][];
}) {
  return (
    <div className="flex items-start justify-between gap-8 border-b-2 border-[var(--accent)] pb-5">
      <div className="flex min-w-0 gap-3.5">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- a data URL the visitor picked
          <img src={logo} alt="" className="h-14 w-auto max-w-[120px] shrink-0 object-contain" />
        ) : null}
        <div className="min-w-0">
          <p className="font-display text-[22px] font-semibold leading-tight tracking-tight">{v.co}</p>
          <p className="mt-1 whitespace-pre-line text-[11px] text-[#5b5549]">{v.coAddr}</p>
          <p className="mt-0.5 text-[11px] text-[#5b5549]">
            {[v.coPhone && `Phone: ${v.coPhone}`, v.coGst && `GSTIN: ${v.coGst}`].filter(Boolean).join("  ·  ")}
          </p>
        </div>
      </div>
      <div className="shrink-0 text-right">
        <p className="font-display text-[19px] font-semibold uppercase leading-tight tracking-wide text-[var(--accent)]">
          {title}
        </p>
        <dl className="mt-2 space-y-0.5 text-[11px]">
          {meta.map(([label, value]) => (
            <div key={label} className="flex justify-end gap-2">
              <dt className="text-[#8a8474]">{label}</dt>
              <dd className="min-w-[5.5rem] font-medium">{value || " "}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function Box({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`keep rounded-md border border-[#dcd4c4] p-3 ${className}`}>
      <p className={LABEL}>{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/** A name with its address and extra lines, e.g. consignor or billed-to. */
export function Party({ label, name, addr, lines = [] }: { label: string; name?: string; addr?: string; lines?: (string | false | undefined)[] }) {
  return (
    <Box label={label}>
      <p className="text-[13px] font-semibold">{name || " "}</p>
      <p className="whitespace-pre-line text-[11px] text-[#5b5549]">{addr}</p>
      {lines.filter(Boolean).map((l) => (
        <p key={l as string} className="text-[11px] text-[#5b5549]">
          {l}
        </p>
      ))}
    </Box>
  );
}

/** Label and value cells in a bordered grid. */
export function KV({ items, cols = 4 }: { items: [string, ReactNode][]; cols?: number }) {
  return (
    <div
      className="keep grid overflow-hidden rounded-md border border-[#dcd4c4] bg-[#dcd4c4] gap-px"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {items.map(([label, value]) => (
        <div key={label} className="bg-white px-3 py-2">
          <p className={LABEL}>{label}</p>
          <p className="mt-0.5 min-h-[1.1rem] break-words text-[12px] font-medium">{value || " "}</p>
        </div>
      ))}
    </div>
  );
}

/** `right` lists the column numbers that hold figures. */
export function Tbl({ head, rows, right = [], widths = [] }: { head: string[]; rows: ReactNode[][]; right?: number[]; widths?: (string | undefined)[] }) {
  return (
    <table className="w-full border-collapse text-[11.5px]">
      <thead>
        <tr>
          {head.map((h, i) => (
            <th
              key={h}
              style={{ width: widths[i] }}
              className={`bg-[var(--accent)] px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.06em] text-white first:rounded-l-md last:rounded-r-md ${right.includes(i) ? "text-right" : "text-left"}`}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, k) => (
          <tr key={k} className="border-b border-[#e8e1d3]">
            {r.map((c, i) => (
              <td key={i} className={`h-8 px-2.5 py-1.5 align-top ${right.includes(i) ? "text-right tabular-nums" : ""}`}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Right-aligned sums; the last row is the one that matters. */
export function Totals({ rows, inWords }: { rows: [string, string][]; inWords?: string }) {
  return (
    <div className="keep mt-4 flex items-end justify-between gap-8">
      <p className="max-w-[55%] text-[11px] text-[#5b5549]">
        {inWords ? (
          <>
            <span className={LABEL}>Amount in words</span>
            <br />
            <span className="font-medium text-[#17130e]">{inWords}</span>
          </>
        ) : null}
      </p>
      <dl className="w-[42%] text-[12px]">
        {rows.map(([label, value], i) => (
          <div
            key={label}
            className={
              i === rows.length - 1
                ? "mt-1.5 flex justify-between rounded-md bg-[var(--accent)] px-3 py-2 text-[14px] font-semibold text-white"
                : "flex justify-between px-3 py-1"
            }
          >
            <dt>{label}</dt>
            <dd className="tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Sign({ labels }: { labels: string[] }) {
  return (
    <div className="keep mt-14 flex justify-between gap-10">
      {labels.map((l) => (
        <p key={l} className="min-w-[9.5rem] border-t border-[#17130e] pt-1.5 text-center text-[10.5px] text-[#5b5549]">
          {l}
        </p>
      ))}
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="mt-4 whitespace-pre-line text-[10.5px] leading-relaxed text-[#5b5549]">{children}</p>;
}

/** The paid stamp, laid over the document near the totals. */
export function PaidStamp({ show, slam, caption, label = "Paid", className = "bottom-40 right-64" }: { show: boolean; slam: boolean; caption?: string; label?: string; className?: string }) {
  return show ? (
    <div className={`absolute ${className}`}>
      <Stamp key={String(slam)} label={label} caption={caption} animate={slam} />
    </div>
  ) : null;
}

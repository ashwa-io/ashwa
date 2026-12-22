"use client";

import { useState } from "react";

const INPUT =
  "mt-1.5 block min-h-12 w-full rounded-xl border border-input bg-card px-4 text-base placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25";

type Field = { key: string; label: string; hint?: string };
type Result = { label: string; value: string; strong?: boolean };

const num = (s: string | undefined) => {
  const n = parseFloat(s ?? "");
  return Number.isFinite(n) && n >= 0 ? n : 0;
};
const fmt = (n: number, digits = 2) =>
  Number.isFinite(n) && n > 0 ? n.toLocaleString("en-IN", { maximumFractionDigits: digits }) : "–";
const money = (n: number) => (Number.isFinite(n) && n !== 0 ? `₹ ${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}` : "–");

/** Number fields on the left, the answers on the right, worked out as you type. Nothing is stored or sent. */
function Calculator({ fields, results }: { fields: Field[]; results: (v: Record<string, number>) => Result[] }) {
  const [v, setV] = useState<Record<string, string>>({});
  const out = results(Object.fromEntries(fields.map((f) => [f.key, num(v[f.key])])));
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <form className="grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 md:p-8" onSubmit={(e) => e.preventDefault()}>
        {fields.map((f) => (
          <label key={f.key} className="block text-sm font-medium">
            {f.label}
            <input
              inputMode="decimal"
              value={v[f.key] ?? ""}
              placeholder={f.hint}
              onChange={(e) => setV({ ...v, [f.key]: e.target.value })}
              className={INPUT}
            />
          </label>
        ))}
        <button
          type="button"
          onClick={() => setV({})}
          className="min-h-12 justify-self-start rounded-full border border-foreground/20 px-6 text-sm font-medium transition-colors hover:border-foreground sm:col-span-2"
        >
          Clear
        </button>
      </form>
      <dl aria-live="polite" className="on-ink flex flex-col justify-center divide-y divide-ink-line rounded-2xl px-6 md:px-8">
        {out.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-6 py-5">
            <dt className="text-ink-muted">{r.label}</dt>
            <dd className={r.strong ? "font-display text-4xl font-semibold tracking-tight tabular-nums" : "font-display text-2xl font-semibold tracking-tight tabular-nums"}>
              {r.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function MileageCalculator() {
  return (
    <Calculator
      fields={[
        { key: "start", label: "Odometer at the first full tank (km)", hint: "45,200" },
        { key: "end", label: "Odometer at the next full tank (km)", hint: "45,830" },
        { key: "fuel", label: "Fuel filled at the second fill (litres)", hint: "42" },
        { key: "price", label: "Fuel price per litre (₹), optional", hint: "" },
      ]}
      results={({ start, end, fuel, price }) => {
        const km = end > start ? end - start : 0;
        const kmpl = fuel ? km / fuel : 0;
        return [
          { label: "Mileage (km per litre)", value: fmt(kmpl), strong: true },
          { label: "Distance covered (km)", value: fmt(km, 0) },
          { label: "Fuel cost per km", value: money(km && price ? (fuel * price) / km : 0) },
          { label: "Fuel cost for this stretch", value: money(fuel * price) },
        ];
      }}
    />
  );
}

export function TripCostCalculator() {
  return (
    <Calculator
      fields={[
        { key: "km", label: "Trip distance, both ways (km)", hint: "640" },
        { key: "kmpl", label: "Vehicle mileage (km per litre)", hint: "4.5" },
        { key: "price", label: "Fuel price per litre (₹)" },
        { key: "toll", label: "Tolls and parking (₹)" },
        { key: "driver", label: "Driver allowance and bhatta (₹)" },
        { key: "other", label: "Loading, permits and other costs (₹)" },
        { key: "freight", label: "Freight or fare you charge (₹), optional" },
      ]}
      results={({ km, kmpl, price, toll, driver, other, freight }) => {
        const fuel = kmpl ? (km / kmpl) * price : 0;
        const total = fuel + toll + driver + other;
        return [
          { label: "Total trip cost", value: money(total), strong: true },
          { label: "Fuel cost", value: money(fuel) },
          { label: "Cost per km", value: money(km ? total / km : 0) },
          { label: freight && freight < total ? "Loss on this trip" : "Left after costs", value: freight ? money(Math.abs(freight - total)) : "–" },
        ];
      }}
    />
  );
}

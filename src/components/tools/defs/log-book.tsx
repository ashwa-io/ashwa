"use client";

import { Head, KV, Sign, Tbl, company, day, num, type ToolDef } from "../doc-kit";
import { Workbench } from "../workbench";

const co = company("Company", ["Orbit Infra Pvt Ltd", "Sector 24, Atal Nagar\nNava Raipur, Chhattisgarh 492018", "0771 400 1122", ""]);

const def: ToolDef = {
  slug: "vehicle-log-book-format",
  file: (v) => `Log-book-${v.vehicle || "vehicle"}-${v.month || ""}`.replace(/\s+/g, "-"),
  defaults: { blank: "18" },
  sections: [
    co.section,
    {
      title: "Vehicle",
      fields: [
        { key: "vehicle", label: "Vehicle no." },
        { key: "vehicleType", label: "Vehicle type" },
        { key: "driver", label: "Driver" },
        { key: "month", label: "Month" },
        { key: "blank", label: "Blank rows to print", type: "number", wide: true },
      ],
    },
  ],
  tables: [
    {
      key: "trips",
      title: "Entries (optional)",
      add: "Add entry",
      columns: [
        { key: "date", label: "Date", type: "date" },
        { key: "purpose", label: "Purpose" },
        { key: "from", label: "From" },
        { key: "to", label: "To" },
        { key: "open", label: "Opening km", type: "number" },
        { key: "close", label: "Closing km", type: "number" },
        { key: "fuel", label: "Fuel filled (L)", type: "number", wide: true },
      ],
    },
  ],
  sample: {
    v: { ...co.sample, vehicle: "CG 04 NT 7781", vehicleType: "Bolero pickup", driver: "Sunil Yadav", month: "December 2026" },
    t: {
      trips: [
        { date: "2026-12-01", purpose: "Site visit", from: "Office", to: "Arang site", open: "48210", close: "48286", fuel: "" },
        { date: "2026-12-02", purpose: "Material pickup", from: "Office", to: "Urla depot", open: "48286", close: "48331", fuel: "30" },
        { date: "2026-12-03", purpose: "Client meeting", from: "Office", to: "Bhilai", open: "48331", close: "48404", fuel: "" },
      ],
    },
  },
  Doc: ({ v, t, logo }) => {
    const typed = (t.trips ?? []).filter((r) => Object.values(r).some(Boolean));
    const empty = Array.from({ length: Math.min(60, Math.max(0, Math.round(num(v.blank)))) }, () => ["", "", "", "", "", "", "", "", ""]);
    return (
      <>
        <Head v={v} logo={logo} title="Vehicle Log Book" meta={[["Month", v.month]]} />
        <div className="mt-4">
          <KV items={[["Vehicle no.", v.vehicle], ["Vehicle type", v.vehicleType], ["Driver", v.driver], ["Month", v.month]]} />
        </div>
        <div className="mt-4">
          <Tbl
            head={["Date", "From", "To", "Purpose", "Open km", "Close km", "Km", "Fuel (L)", "Sign"]}
            widths={["15%", "12%", "13%", "17%", "10%", "10%", "6%", "8%"]}
            right={[4, 5, 6, 7]}
            rows={[
              ...typed.map((r) => [day(r.date), r.from, r.to, r.purpose, r.open, r.close, r.open && r.close ? Math.max(0, num(r.close) - num(r.open)) : "", r.fuel, ""]),
              ...empty,
            ]}
          />
        </div>
        <Sign labels={["Driver's signature", "Checked by"]} />
      </>
    );
  },
};

export default function Tool() {
  return <Workbench def={def} />;
}

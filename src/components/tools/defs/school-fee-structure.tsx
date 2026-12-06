"use client";

import { Head, Note, Sign, Tbl, company, day, inr, num, type ToolDef } from "../doc-kit";
import { Workbench } from "../workbench";

const co = company("School", ["Gyan Ganga Public School", "Ring Road No. 2, Bhanpuri\nRaipur, Chhattisgarh 492008", "0771 255 0101", ""]);

const def: ToolDef = {
  slug: "school-bus-fee-structure",
  file: (v) => `Bus-fee-structure-${v.session || "session"}`.replace(/\s+/g, "-"),
  defaults: { months: "11" },
  sections: [
    co.section,
    {
      title: "Session",
      fields: [
        { key: "session", label: "Academic session" },
        { key: "from", label: "Effective from", type: "date" },
        { key: "months", label: "Months charged in a year", type: "number", wide: true },
        { key: "notes", label: "Notes for parents", type: "textarea" },
      ],
    },
  ],
  tables: [
    {
      key: "routes",
      title: "Routes or zones",
      add: "Add route",
      columns: [
        { key: "zone", label: "Route / zone" },
        { key: "distance", label: "Distance slab" },
        { key: "areas", label: "Areas and stops covered", wide: true },
        { key: "fee", label: "Monthly fee (₹)", type: "number", wide: true },
      ],
    },
  ],
  sample: {
    v: {
      ...co.sample,
      session: "2026-27",
      from: "2026-04-01",
      notes: "Fees are payable quarterly in advance, by the 10th of April, July, October and January.\nA change of stop or route must be requested in writing at the transport desk.\nTransport is charged for the months shown above; vacation months are not charged.",
    },
    t: {
      routes: [
        { zone: "Zone A", distance: "Up to 3 km", areas: "Bhanpuri, Urkura, Birgaon", fee: "1100" },
        { zone: "Zone B", distance: "3 to 6 km", areas: "Gudhiyari, Kota, Tatibandh", fee: "1400" },
        { zone: "Zone C", distance: "6 to 10 km", areas: "Shankar Nagar, Pandri, Telibandha", fee: "1700" },
        { zone: "Zone D", distance: "Above 10 km", areas: "Naya Raipur, Mana, Dumartarai", fee: "2100" },
      ],
    },
  },
  Doc: ({ v, t, logo }) => {
    const months = num(v.months);
    return (
      <>
        <Head v={v} logo={logo} title="Transport Fee Structure" meta={[["Session", v.session], ["Effective", day(v.from)]]} />
        <div className="mt-5">
          <Tbl
            head={["Route / zone", "Distance", "Areas and stops covered", "Monthly", "Quarterly", "Yearly"]}
            widths={["13%", "13%", "38%"]}
            right={[3, 4, 5]}
            rows={(t.routes ?? []).map((r) => {
              const fee = num(r.fee);
              return [<b key="z">{r.zone}</b>, r.distance, r.areas, fee ? inr(fee) : "", fee ? inr(fee * 3) : "", fee && months ? inr(fee * months) : ""];
            })}
          />
        </div>
        {months ? <Note>Yearly fee is the monthly fee for {months} months.</Note> : null}
        {v.notes ? (
          <ul className="keep mt-4 list-disc space-y-1 pl-5 text-[11.5px] leading-relaxed">
            {v.notes.split("\n").filter((n) => n.trim()).map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}
        <Sign labels={["Transport in-charge", "Principal"]} />
      </>
    );
  },
};

export default function Tool() {
  return <Workbench def={def} />;
}

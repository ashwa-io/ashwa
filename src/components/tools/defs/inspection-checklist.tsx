"use client";

import { Box, Head, KV, Sign, company, day, type ToolDef } from "../doc-kit";
import { Workbench } from "../workbench";

const co = company("Company", ["Orbit Infra Pvt Ltd", "Sector 24, Atal Nagar\nNava Raipur, Chhattisgarh 492018", "0771 400 1122", ""]);

const GROUPS: [string, string[]][] = [
  ["Exterior and lights", ["Body damage, new dents or scratches", "Headlights, high and low beam", "Brake lights and tail lights", "Indicators and hazard lights", "Mirrors clean and set", "Windscreen and wipers", "Number plates clean and fixed"]],
  ["Tyres and wheels", ["Tyre pressure, all wheels", "Tread and sidewall condition", "Wheel nuts tight", "Spare wheel, jack and spanner"]],
  ["Under the bonnet", ["Engine oil level", "Coolant level", "Brake fluid level", "Battery terminals", "Leaks under the vehicle"]],
  ["Cabin and controls", ["Foot brake and hand brake", "Steering free play", "Horn", "Seat belts", "Dashboard warning lights", "Fuel level"]],
  ["Safety and documents", ["Fire extinguisher", "First-aid box", "Warning triangle", "RC, insurance, PUC and permit", "Driver's licence on person"]],
];

const def: ToolDef = {
  slug: "vehicle-inspection-checklist",
  file: (v) => `Inspection-checklist-${v.vehicle || "vehicle"}`.replace(/\s+/g, "-"),
  sections: [
    co.section,
    {
      title: "Vehicle",
      fields: [
        { key: "vehicle", label: "Vehicle no." },
        { key: "vehicleType", label: "Vehicle type" },
        { key: "driver", label: "Driver" },
        { key: "date", label: "Date", type: "date" },
        { key: "odo", label: "Odometer (km)", type: "number" },
        { key: "extra", label: "Extra items, one per line", type: "textarea" },
      ],
    },
  ],
  sample: {
    v: { ...co.sample, vehicle: "CG 04 NT 7781", vehicleType: "Bolero pickup", driver: "Sunil Yadav", date: "2026-12-06", odo: "48432", extra: "Tail lift working\nLoad secured and tarpaulin tied" },
  },
  Doc: ({ v, logo }) => {
    const extra = (v.extra ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
    const groups = extra.length ? [...GROUPS, ["Other checks", extra] as [string, string[]]] : GROUPS;
    const box = <span className="mx-auto block size-3.5 rounded-[3px] border border-[#17130e]" />;
    return (
      <>
        <Head v={v} logo={logo} title="Daily Vehicle Inspection" meta={[["Date", day(v.date)]]} />
        <div className="mt-4">
          <KV items={[["Vehicle no.", v.vehicle], ["Vehicle type", v.vehicleType], ["Driver", v.driver], ["Odometer", v.odo && `${v.odo} km`]]} />
        </div>
        <div className="mt-4 columns-2 gap-4">
          {groups.map(([title, items]) => (
            <table key={title} className="keep mb-4 w-full border-collapse text-[11px]">
              <thead>
                <tr>
                  <th className="rounded-l-md bg-[var(--accent)] px-2.5 py-1.5 text-left text-[10px] font-semibold uppercase tracking-[0.06em] text-white">{title}</th>
                  <th className="w-9 bg-[var(--accent)] py-1.5 text-[10px] font-semibold uppercase text-white">OK</th>
                  <th className="w-11 rounded-r-md bg-[var(--accent)] py-1.5 text-[10px] font-semibold uppercase text-white">Not OK</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item} className="border-b border-[#e8e1d3]">
                    <td className="px-2.5 py-1.5">{item}</td>
                    <td>{box}</td>
                    <td>{box}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
        <Box label="Defects found and action taken" className="mt-1 min-h-24">
          {" "}
        </Box>
        <Sign labels={["Driver's signature", "Supervisor's signature"]} />
      </>
    );
  },
};

export default function Tool() {
  return <Workbench def={def} />;
}

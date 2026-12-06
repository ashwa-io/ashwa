"use client";

import { Box, Head, KV, PaidStamp, Sign, Totals, company, day, inr, num, words, type ToolDef, type Values } from "../doc-kit";
import { Workbench } from "../workbench";

const co = company("Your travel business", ["Narmada Travels", "Near Bus Stand, Pandri\nRaipur, Chhattisgarh 492004", "98271 44556", ""]);

/** Hours between two date and time pairs; 0 when either is missing. */
const hours = (v: Values) => {
  const a = Date.parse(`${v.startDate}T${v.startTime}`);
  const b = Date.parse(`${v.endDate || v.startDate}T${v.endTime}`);
  return Number.isFinite(a) && Number.isFinite(b) && b > a ? Math.round(((b - a) / 36e5) * 10) / 10 : 0;
};

const def: ToolDef = {
  slug: "trip-sheet-format",
  file: (v) => `Duty-slip-${v.slipNo || "draft"}`,
  paid: "Mark as paid",
  defaults: { duty: "Local" },
  sections: [
    co.section,
    {
      title: "Duty",
      fields: [
        { key: "slipNo", label: "Duty slip no." },
        { key: "duty", label: "Type of duty", type: "select", options: ["Local", "Outstation", "Airport transfer", "Monthly hire"] },
        { key: "vehicle", label: "Vehicle no." },
        { key: "vehicleType", label: "Vehicle type" },
        { key: "driver", label: "Driver name" },
        { key: "driverPhone", label: "Driver phone" },
      ],
    },
    {
      title: "Guest",
      fields: [
        { key: "guest", label: "Guest name" },
        { key: "guestPhone", label: "Guest phone" },
        { key: "bookedBy", label: "Booked by (company / agent)", wide: true },
        { key: "pickup", label: "Pickup" },
        { key: "drop", label: "Drop / places visited" },
      ],
    },
    {
      title: "Readings",
      fields: [
        { key: "startDate", label: "Start date", type: "date" },
        { key: "startTime", label: "Start time", type: "time" },
        { key: "endDate", label: "End date", type: "date" },
        { key: "endTime", label: "End time", type: "time" },
        { key: "startKm", label: "Opening km", type: "number" },
        { key: "endKm", label: "Closing km", type: "number" },
      ],
    },
    {
      title: "Package and extras",
      fields: [
        { key: "pkg", label: "Package", wide: true },
        { key: "base", label: "Package amount (₹)", type: "number" },
        { key: "pkgKm", label: "Km included", type: "number" },
        { key: "pkgHr", label: "Hours included", type: "number" },
        { key: "kmRate", label: "Extra km rate (₹)", type: "number" },
        { key: "hrRate", label: "Extra hour rate (₹)", type: "number" },
        { key: "toll", label: "Toll (₹)", type: "number" },
        { key: "parking", label: "Parking (₹)", type: "number" },
        { key: "permit", label: "Permit / state tax (₹)", type: "number" },
        { key: "bata", label: "Driver allowance (₹)", type: "number" },
        { key: "night", label: "Night halt (₹)", type: "number" },
        { key: "remarks", label: "Remarks", type: "textarea" },
      ],
    },
  ],
  sample: {
    v: {
      ...co.sample,
      slipNo: "DS-2291",
      vehicle: "CG 04 NT 7781",
      vehicleType: "Ertiga, 6+1",
      driver: "Sunil Yadav",
      driverPhone: "91790 22334",
      guest: "Mr. Aarav Mehta",
      guestPhone: "98930 11200",
      bookedBy: "Orbit Infra Pvt Ltd",
      pickup: "Hotel Babylon, VIP Road",
      drop: "Naya Raipur, Sirpur and back",
      startDate: "2026-12-06",
      startTime: "08:30",
      endDate: "2026-12-06",
      endTime: "19:00",
      startKm: "48210",
      endKm: "48432",
      pkg: "8 hours / 80 km",
      base: "2200",
      pkgKm: "80",
      pkgHr: "8",
      kmRate: "14",
      hrRate: "150",
      toll: "180",
      parking: "60",
      bata: "300",
      remarks: "Km and time counted garage to garage.",
    },
  },
  Doc: ({ v, logo, paid, slam }) => {
    const km = Math.max(0, num(v.endKm) - num(v.startKm));
    const hr = hours(v);
    const extraKm = Math.max(0, km - num(v.pkgKm));
    const extraHr = Math.max(0, Math.ceil(hr - num(v.pkgHr)));
    const lines: [string, number][] = [
      [`Package${v.pkg ? `: ${v.pkg}` : ""}`, num(v.base)],
      [`Extra km: ${extraKm} x ${inr(num(v.kmRate))}`, extraKm * num(v.kmRate)],
      [`Extra hours: ${extraHr} x ${inr(num(v.hrRate))}`, extraHr * num(v.hrRate)],
      ["Toll", num(v.toll)],
      ["Parking", num(v.parking)],
      ["Permit / state tax", num(v.permit)],
      ["Driver allowance", num(v.bata)],
      ["Night halt", num(v.night)],
    ];
    const total = lines.reduce((a, [, n]) => a + n, 0);
    return (
      <>
        <Head v={v} logo={logo} title="Duty Slip" meta={[["Slip no.", v.slipNo], ["Date", day(v.startDate)], ["Duty", v.duty]]} />
        <div className="mt-4">
          <KV
            items={[
              ["Guest", [v.guest, v.guestPhone].filter(Boolean).join(", ")],
              ["Booked by", v.bookedBy],
              ["Vehicle", [v.vehicle, v.vehicleType].filter(Boolean).join(", ")],
              ["Driver", [v.driver, v.driverPhone].filter(Boolean).join(", ")],
            ]}
            cols={2}
          />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Box label="Pickup">{v.pickup || " "}</Box>
          <Box label="Drop / places visited">{v.drop || " "}</Box>
        </div>
        <div className="mt-3">
          <KV
            items={[
              ["Start", [day(v.startDate), v.startTime].filter(Boolean).join(", ")],
              ["End", [day(v.endDate || v.startDate), v.endTime].filter(Boolean).join(", ")],
              ["Total hours", hr ? `${hr} h` : ""],
              ["Opening km", v.startKm],
              ["Closing km", v.endKm],
              ["Total km", km ? `${km} km` : ""],
            ]}
            cols={3}
          />
        </div>
        <div className="relative">
          <Totals
            inWords={total ? words(total) : undefined}
            rows={[
              ...lines.filter(([, n], i) => i === 0 || n).map(([l, n]) => [l, inr(n)] as [string, string]),
              [paid ? "Total paid" : "Total", inr(total)],
            ]}
          />
          <PaidStamp show={paid} slam={slam} className="left-[34%] top-1" />
        </div>
        <div className="mt-4">
          <Box label="Remarks">
            <p className="whitespace-pre-line text-[11px]">{v.remarks || " "}</p>
          </Box>
        </div>
        <Sign labels={["Guest's signature", "Driver's signature", `For ${v.co || "the operator"}`]} />
      </>
    );
  },
};

export default function Tool() {
  return <Workbench def={def} />;
}

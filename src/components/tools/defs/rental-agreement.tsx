"use client";

import type { ReactNode } from "react";

import { KV, Sign, day, inr, num, words, type ToolDef } from "../doc-kit";
import { Workbench } from "../workbench";

/** A filled-in blank inside a clause: the value, or a line to write on. */
const B = ({ children }: { children?: ReactNode }) =>
  children ? <b className="font-semibold">{children}</b> : <span className="inline-block w-24 border-b border-[#17130e] align-baseline">&nbsp;</span>;

const def: ToolDef = {
  slug: "vehicle-rental-agreement-format",
  file: (v) => `Rental-agreement-${v.regNo || "vehicle"}`.replace(/\s+/g, "-"),
  defaults: { per: "day", fuel: "Return with the same fuel level" },
  sections: [
    {
      title: "Owner",
      fields: [
        { key: "co", label: "Owner / business name", wide: true },
        { key: "coAddr", label: "Address", type: "textarea" },
        { key: "coPhone", label: "Phone" },
        { key: "coGst", label: "GSTIN (optional)" },
      ],
    },
    {
      title: "Renter",
      fields: [
        { key: "rName", label: "Full name", wide: true },
        { key: "rAddr", label: "Address", type: "textarea" },
        { key: "rPhone", label: "Phone" },
        { key: "rDl", label: "Driving licence no." },
        { key: "rId", label: "ID proof and number", wide: true },
      ],
    },
    {
      title: "Vehicle",
      fields: [
        { key: "model", label: "Make and model" },
        { key: "regNo", label: "Registration no." },
        { key: "colour", label: "Colour" },
        { key: "fuelType", label: "Fuel type" },
        { key: "odo", label: "Odometer at handover (km)", type: "number" },
        { key: "fuelLevel", label: "Fuel at handover" },
      ],
    },
    {
      title: "Period and money",
      fields: [
        { key: "from", label: "Start date", type: "date" },
        { key: "fromTime", label: "Start time", type: "time" },
        { key: "to", label: "Return date", type: "date" },
        { key: "toTime", label: "Return time", type: "time" },
        { key: "rent", label: "Rent (₹)", type: "number" },
        { key: "per", label: "Charged per", type: "select", options: ["day", "week", "month", "trip"] },
        { key: "deposit", label: "Security deposit (₹)", type: "number" },
        { key: "kmLimit", label: "Km allowed", type: "number" },
        { key: "extraKm", label: "Extra km charge (₹)", type: "number" },
        { key: "late", label: "Late return, per hour (₹)", type: "number" },
        { key: "fuel", label: "Fuel", type: "select", options: ["Return with the same fuel level", "Fuel included in the rent", "Renter pays for all fuel"], wide: true },
      ],
    },
    {
      title: "Signing",
      fields: [
        { key: "place", label: "Place" },
        { key: "date", label: "Agreement date", type: "date" },
        { key: "special", label: "Special terms", type: "textarea" },
      ],
    },
  ],
  sample: {
    v: {
      co: "Mahanadi Self Drive Cars",
      coAddr: "Shop 4, Magneto Mall Road, Labhandi\nRaipur, Chhattisgarh 492001",
      coPhone: "98261 77889",
      coGst: "",
      rName: "Aarav Mehta",
      rAddr: "B-204, Ashoka Ratan, Shankar Nagar\nRaipur, Chhattisgarh",
      rPhone: "98930 11200",
      rDl: "CG04 20190012345",
      rId: "Aadhaar XXXX XXXX 4821",
      model: "Maruti Suzuki Ertiga VXi",
      regNo: "CG 07 AT 9031",
      colour: "Pearl white",
      fuelType: "Petrol",
      odo: "38420",
      fuelLevel: "Half tank",
      from: "2026-12-06",
      fromTime: "09:00",
      to: "2026-12-09",
      toTime: "09:00",
      rent: "2200",
      deposit: "5000",
      kmLimit: "250",
      extraKm: "12",
      late: "200",
      place: "Raipur",
      date: "2026-12-06",
      special: "The vehicle shall not be taken outside Chhattisgarh without the Owner's written consent.",
    },
  },
  Doc: ({ v, logo }) => {
    const clauses: ReactNode[] = [
      <>
        <b>Vehicle.</b> The Owner rents to the Renter the vehicle <B>{v.model}</B>, registration number <B>{v.regNo}</B>, colour <B>{v.colour}</B>, fuel type <B>{v.fuelType}</B>, together with its documents, tools and spare wheel.
      </>,
      <>
        <b>Period.</b> The rental starts on <B>{day(v.from)}</B> at <B>{v.fromTime}</B> and ends on <B>{day(v.to)}</B> at <B>{v.toTime}</B>, when the vehicle must be returned to the Owner&apos;s address unless both parties agree otherwise in writing.
      </>,
      <>
        <b>Rent.</b> The Renter shall pay <B>{v.rent && `${inr(num(v.rent))} (${words(num(v.rent))})`}</B> per {v.per}, payable in advance. Rent for any extension is payable before the extension begins.
      </>,
      <>
        <b>Security deposit.</b> The Renter has paid a refundable deposit of <B>{v.deposit && inr(num(v.deposit))}</B>. The Owner shall return it when the vehicle is returned, less any amount due under this agreement.
      </>,
      <>
        <b>Kilometres.</b> The rent covers <B>{v.kmLimit && `${v.kmLimit} km`}</B> per {v.per}. Each kilometre beyond this is charged at <B>{v.extraKm && inr(num(v.extraKm))}</B>. The odometer at handover reads <B>{v.odo && `${v.odo} km`}</B>.
      </>,
      <>
        <b>Fuel.</b> Fuel level at handover: <B>{v.fuelLevel}</B>. {v.fuel}.
      </>,
      <>
        <b>Late return.</b> If the vehicle is returned late, the Renter shall pay <B>{v.late && inr(num(v.late))}</B> for each hour or part of an hour of delay, in addition to the rent.
      </>,
      <>
        <b>Use.</b> The vehicle shall be driven only by the Renter, who holds a valid driving licence. It shall not be used for hire or reward, racing, towing, carrying goods or passengers beyond its capacity, or any unlawful purpose, nor driven under the influence of alcohol or drugs. It shall not be sub-let or handed to anyone else.
      </>,
      <>
        <b>Fines and tolls.</b> The Renter is responsible for all tolls, parking charges, traffic fines and challans arising during the rental period, including those notified after the vehicle is returned.
      </>,
      <>
        <b>Care and damage.</b> The Renter shall take reasonable care of the vehicle and return it in the condition in which it was received, fair wear and tear excepted. The Renter shall bear the cost of repairing damage caused during the rental period that is not recovered from insurance, and the Owner&apos;s loss of rent while the vehicle is under repair.
      </>,
      <>
        <b>Accident, breakdown or theft.</b> The Renter shall inform the Owner immediately, report to the police where the law requires, and not admit liability or authorise repairs without the Owner&apos;s consent.
      </>,
      <>
        <b>Tracking.</b> The Renter is aware that the vehicle may be fitted with a GPS tracking device and agrees to its location being recorded during the rental period.
      </>,
      <>
        <b>Ending early.</b> The Owner may end this agreement and take back the vehicle at once if the Renter breaks any of its terms.
      </>,
      ...(v.special ? [<><b>Special terms.</b> {v.special}</>] : []),
    ];
    return (
      <>
        <div className="border-b-2 border-[var(--accent)] pb-4 text-center">
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element -- a data URL the visitor picked
            <img src={logo} alt="" className="mx-auto mb-2 h-12 w-auto object-contain" />
          ) : null}
          <p className="font-display text-[21px] font-semibold uppercase tracking-wide text-[var(--accent)]">Vehicle Rental Agreement</p>
        </div>
        <p className="mt-4 text-[12px] leading-relaxed">
          This agreement is made at <B>{v.place}</B> on <B>{day(v.date)}</B> between the Owner and the Renter named below.
        </p>
        <div className="mt-3">
          <KV
            cols={2}
            items={[
              ["Owner", <>{v.co}<br /><span className="whitespace-pre-line font-normal text-[#5b5549]">{v.coAddr}</span><br /><span className="font-normal text-[#5b5549]">{[v.coPhone && `Phone: ${v.coPhone}`, v.coGst && `GSTIN: ${v.coGst}`].filter(Boolean).join("  ·  ")}</span></>],
              ["Renter", <>{v.rName}<br /><span className="whitespace-pre-line font-normal text-[#5b5549]">{v.rAddr}</span><br /><span className="font-normal text-[#5b5549]">{[v.rPhone && `Phone: ${v.rPhone}`, v.rDl && `DL: ${v.rDl}`, v.rId].filter(Boolean).join("  ·  ")}</span></>],
            ]}
          />
        </div>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-[11.5px] leading-relaxed marker:font-semibold">
          {clauses.map((c, i) => (
            <li key={i} className="keep pl-1">
              {c}
            </li>
          ))}
        </ol>
        <p className="keep mt-4 text-[11.5px] leading-relaxed">
          Both parties have read and understood this agreement and sign it of their own free will.
        </p>
        <Sign labels={["Owner", "Renter", "Witness 1", "Witness 2"]} />
      </>
    );
  },
};

export default function Tool() {
  return <Workbench def={def} />;
}

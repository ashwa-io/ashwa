"use client";

import { Head, KV, PaidStamp, Sign, Tbl, Totals, company, day, inr, num, words, type ToolDef } from "../doc-kit";
import { Workbench } from "../workbench";

const co = company("School or contractor", ["Gyan Ganga Public School", "Ring Road No. 2, Bhanpuri\nRaipur, Chhattisgarh 492008", "0771 255 0101", ""]);

const def: ToolDef = {
  slug: "school-bus-fee-receipt",
  tablesAfter: 3,
  file: (v) => `Bus-fee-receipt-${v.receiptNo || v.student || "draft"}`.replace(/\s+/g, "-"),
  paid: "Stamp as paid",
  defaults: { mode: "UPI", paid: "1" },
  sections: [
    co.section,
    {
      title: "Receipt",
      fields: [
        { key: "receiptNo", label: "Receipt no." },
        { key: "date", label: "Date", type: "date" },
        { key: "session", label: "Session" },
        { key: "period", label: "Fee period" },
      ],
    },
    {
      title: "Student",
      fields: [
        { key: "student", label: "Student name" },
        { key: "cls", label: "Class and section" },
        { key: "admNo", label: "Admission no." },
        { key: "parent", label: "Parent / guardian" },
        { key: "route", label: "Bus route" },
        { key: "stop", label: "Stop" },
      ],
    },
    {
      title: "Payment",
      fields: [
        { key: "mode", label: "Mode", type: "select", options: ["UPI", "Cash", "Cheque", "Bank transfer", "Card"] },
        { key: "ref", label: "Reference no." },
      ],
    },
  ],
  tables: [
    {
      key: "fees",
      title: "Fee lines",
      add: "Add fee line",
      columns: [
        { key: "label", label: "Description" },
        { key: "amount", label: "Amount (₹)", type: "number" },
      ],
    },
  ],
  sample: {
    v: {
      ...co.sample,
      receiptNo: "TR-0418",
      date: "2026-12-06",
      session: "2026-27",
      period: "October to December 2026",
      student: "Ananya Verma",
      cls: "VI B",
      admNo: "2021/0347",
      parent: "Mr. Sunil Verma",
      route: "Route 3, North",
      stop: "Shankar Nagar Chowk",
      ref: "UPI 634512908877",
    },
    t: {
      fees: [
        { label: "Transport fee, 3 months", amount: "4500" },
        { label: "Late fee", amount: "100" },
      ],
    },
  },
  Doc: ({ v, t, logo, paid, slam }) => {
    const fees = t.fees ?? [];
    const total = fees.reduce((a, r) => a + num(r.amount), 0);
    return (
      <>
        <Head v={v} logo={logo} title="Transport Fee Receipt" meta={[["Receipt no.", v.receiptNo], ["Date", day(v.date)], ["Session", v.session]]} />
        <div className="mt-4">
          <KV
            cols={3}
            items={[
              ["Student", v.student],
              ["Class and section", v.cls],
              ["Admission no.", v.admNo],
              ["Parent / guardian", v.parent],
              ["Bus route", v.route],
              ["Stop", v.stop],
            ]}
          />
        </div>
        <div className="mt-4">
          <Tbl
            head={["#", "Description", "Amount"]}
            widths={["7%"]}
            right={[2]}
            rows={fees.map((r, i) => [i + 1, r.label, r.amount ? inr(num(r.amount)) : ""])}
          />
        </div>
        <div className="relative">
          <Totals inWords={total ? words(total) : undefined} rows={[["Fee period", v.period || " "], ["Paid by", [v.mode, v.ref].filter(Boolean).join(", ")], [paid ? "Received" : "Amount due", inr(total)]]} />
          <PaidStamp show={paid} slam={slam} caption={day(v.date) || undefined} className="left-[34%] top-0" />
        </div>
        <Sign labels={["Parent's signature", "Accountant / cashier"]} />
      </>
    );
  },
};

export default function Tool() {
  return <Workbench def={def} />;
}

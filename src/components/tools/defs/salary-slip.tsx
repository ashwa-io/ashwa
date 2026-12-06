"use client";

import { Head, KV, PaidStamp, Sign, Tbl, Totals, company, day, inr, num, words, type ToolDef, type Values } from "../doc-kit";
import { Workbench } from "../workbench";

const co = company("Employer", ["Shree Balaji Roadlines", "Transport Nagar, Ring Road No. 1\nRaipur, Chhattisgarh 492001", "98765 43210", ""]);
const LINE = [
  { key: "label", label: "Description" },
  { key: "amount", label: "Amount (₹)", type: "number" as const },
];
const sum = (rows: Values[] = []) => rows.reduce((a, r) => a + num(r.amount), 0);

const def: ToolDef = {
  slug: "driver-salary-slip-format",
  file: (v) => `Salary-slip-${v.name || "driver"}-${v.month || ""}`.replace(/\s+/g, "-"),
  paid: "Mark as paid",
  defaults: { mode: "Bank transfer" },
  sections: [
    co.section,
    {
      title: "Driver",
      fields: [
        { key: "name", label: "Name" },
        { key: "empId", label: "Employee no." },
        { key: "role", label: "Designation" },
        { key: "dl", label: "Driving licence no." },
        { key: "vehicle", label: "Vehicle no." },
        { key: "account", label: "Bank a/c or UPI" },
      ],
    },
    {
      title: "Pay period",
      fields: [
        { key: "month", label: "Salary for" },
        { key: "payDate", label: "Paid on", type: "date" },
        { key: "days", label: "Days worked", type: "number" },
        { key: "trips", label: "Trips", type: "number" },
        { key: "mode", label: "Payment mode", type: "select", options: ["Bank transfer", "UPI", "Cash", "Cheque"], wide: true },
      ],
    },
  ],
  tables: [
    { key: "earn", title: "Earnings", add: "Add earning", columns: LINE },
    { key: "ded", title: "Deductions", add: "Add deduction", columns: LINE },
  ],
  sample: {
    v: {
      ...co.sample,
      name: "Ramesh Kumar",
      empId: "DRV-014",
      role: "Heavy vehicle driver",
      dl: "CG04 20110045678",
      vehicle: "CG 04 MX 2217",
      account: "SBI A/c XXXX 4471",
      month: "November 2026",
      payDate: "2026-12-05",
      days: "26",
      trips: "11",
      paid: "1",
    },
    t: {
      earn: [
        { label: "Basic salary", amount: "16000" },
        { label: "Trip allowance (bhatta)", amount: "5500" },
        { label: "Overtime", amount: "1800" },
        { label: "Fuel saving incentive", amount: "1000" },
      ],
      ded: [
        { label: "Advance recovered", amount: "3000" },
        { label: "Provident fund", amount: "1920" },
      ],
    },
  },
  Doc: ({ v, t, logo, paid, slam }) => {
    const earn = sum(t.earn);
    const ded = sum(t.ded);
    const net = earn - ded;
    const lines = (rows: Values[] = []) => rows.map((r) => [r.label, r.amount ? inr(num(r.amount)) : ""]);
    return (
      <>
        <Head v={v} logo={logo} title="Salary Slip" meta={[["For", v.month], ["Paid on", day(v.payDate)]]} />
        <div className="mt-4">
          <KV
            cols={3}
            items={[
              ["Name", v.name],
              ["Employee no.", v.empId],
              ["Designation", v.role],
              ["Driving licence", v.dl],
              ["Vehicle no.", v.vehicle],
              ["Bank a/c or UPI", v.account],
              ["Days worked", v.days],
              ["Trips", v.trips],
              ["Payment mode", v.mode],
            ]}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 items-start gap-4">
          <Tbl head={["Earnings", "Amount"]} right={[1]} rows={[...lines(t.earn), [<b key="l">Total earnings</b>, <b key="a">{inr(earn)}</b>]]} />
          <Tbl head={["Deductions", "Amount"]} right={[1]} rows={[...lines(t.ded), [<b key="l">Total deductions</b>, <b key="a">{inr(ded)}</b>]]} />
        </div>
        <div className="relative">
          <Totals
            inWords={net > 0 ? words(net) : undefined}
            rows={[
              ["Total earnings", inr(earn)],
              ["Total deductions", `- ${inr(ded)}`],
              ["Net pay", inr(net)],
            ]}
          />
          <PaidStamp show={paid} slam={slam} caption={day(v.payDate) || undefined} className="left-[36%] top-0" />
        </div>
        <Sign labels={["Driver's signature (received)", `For ${v.co || "the employer"}`]} />
      </>
    );
  },
};

export default function Tool() {
  return <Workbench def={def} />;
}

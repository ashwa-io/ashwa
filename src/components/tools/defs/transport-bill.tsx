"use client";

import { Box, Head, Note, PaidStamp, Party, Sign, Tbl, Totals, company, day, inr, num, words, type ToolDef } from "../doc-kit";
import { Workbench } from "../workbench";

const co = company("Your business", ["Shree Balaji Roadlines", "Transport Nagar, Ring Road No. 1\nRaipur, Chhattisgarh 492001", "98765 43210", "22ABCDE1234F1Z5"]);
const CHARGED = "GST charged on this bill";

const def: ToolDef = {
  slug: "transport-bill-format",
  tablesAfter: 3,
  file: (v) => `Transport-bill-${v.billNo || "draft"}`,
  paid: "Mark as paid",
  defaults: { gstMode: "GST payable by recipient (reverse charge)" },
  sections: [
    co.section,
    {
      title: "Bill",
      fields: [
        { key: "billNo", label: "Bill no." },
        { key: "date", label: "Bill date", type: "date" },
        { key: "due", label: "Due date", type: "date" },
        { key: "sac", label: "SAC code" },
      ],
    },
    {
      title: "Billed to",
      fields: [
        { key: "toName", label: "Customer name", wide: true },
        { key: "toAddr", label: "Address", type: "textarea" },
        { key: "toGst", label: "GSTIN" },
        { key: "toState", label: "State" },
      ],
    },
    {
      title: "Other charges and GST",
      fields: [
        { key: "detention", label: "Detention / halting (₹)", type: "number" },
        { key: "loading", label: "Loading / unloading (₹)", type: "number" },
        { key: "other", label: "Other charges (₹)", type: "number" },
        { key: "advance", label: "Advance received (₹)", type: "number" },
        { key: "gstMode", label: "GST", type: "select", options: ["GST payable by recipient (reverse charge)", CHARGED, "No GST"], wide: true },
        { key: "gstRate", label: "GST rate (%)", type: "number", when: (v) => v.gstMode === CHARGED },
      ],
    },
    {
      title: "Payment details",
      fields: [
        { key: "bank", label: "Bank and branch", wide: true },
        { key: "acName", label: "Account name" },
        { key: "acNo", label: "Account no." },
        { key: "ifsc", label: "IFSC" },
        { key: "upi", label: "UPI ID" },
        { key: "paidOn", label: "Paid on", type: "date" },
        { key: "notes", label: "Notes", type: "textarea" },
      ],
    },
  ],
  tables: [
    {
      key: "trips",
      title: "Trips",
      add: "Add trip",
      columns: [
        { key: "lr", label: "LR no." },
        { key: "date", label: "Date", type: "date" },
        { key: "vehicle", label: "Vehicle no." },
        { key: "weight", label: "Weight / basis" },
        { key: "route", label: "Route", wide: true },
        { key: "amount", label: "Freight (₹)", type: "number", wide: true },
      ],
    },
  ],
  sample: {
    v: {
      ...co.sample,
      billNo: "TB/26-27/0312",
      date: "2026-12-06",
      due: "2026-12-21",
      sac: "9965",
      toName: "Mahamaya Steel Traders",
      toAddr: "Plot 14, Urla Industrial Area\nRaipur, Chhattisgarh 493221",
      toGst: "22AAACM1234A1Z2",
      toState: "Chhattisgarh",
      detention: "1500",
      loading: "600",
      advance: "5000",
      gstRate: "5",
      bank: "State Bank of India, Pandri Branch",
      acName: "Shree Balaji Roadlines",
      acNo: "3012 4455 6677",
      ifsc: "SBIN0001234",
      upi: "balajiroadlines@sbi",
      paidOn: "2026-12-06",
      notes: "Payment within 15 days of the bill date.",
      paid: "1",
    },
    t: {
      trips: [
        { lr: "1048", date: "2026-12-01", vehicle: "CG 04 MX 2217", weight: "8 t", route: "Raipur to Nagpur", amount: "14500" },
        { lr: "1052", date: "2026-12-03", vehicle: "CG 04 MX 2217", weight: "9.5 t", route: "Raipur to Bilaspur", amount: "7200" },
        { lr: "1057", date: "2026-12-05", vehicle: "CG 07 CN 4409", weight: "16 t", route: "Raipur to Hyderabad", amount: "38000" },
      ],
    },
  },
  Doc: ({ v, t, logo, paid, slam }) => {
    const trips = t.trips ?? [];
    const freight = trips.reduce((a, r) => a + num(r.amount), 0);
    const sub = freight + num(v.detention) + num(v.loading) + num(v.other);
    const gst = v.gstMode === CHARGED ? (sub * num(v.gstRate)) / 100 : 0;
    const total = sub + gst;
    return (
      <>
        <Head
          v={v}
          logo={logo}
          title="Transport Bill"
          meta={[
            ["Bill no.", v.billNo],
            ["Date", day(v.date)],
            ["Due", day(v.due)],
          ]}
        />
        <div className="mt-4 grid grid-cols-[1.4fr_1fr] gap-3">
          <Party label="Billed to" name={v.toName} addr={v.toAddr} lines={[v.toGst && `GSTIN: ${v.toGst}`, v.toState && `State: ${v.toState}`]} />
          <Box label="Service">
            <p className="font-medium">Transport of goods by road</p>
            <p className="text-[11px] text-[#5b5549]">{v.sac ? `SAC ${v.sac}` : " "}</p>
          </Box>
        </div>
        <div className="mt-4">
          <Tbl
            head={["#", "LR no.", "Date", "Vehicle no.", "Route", "Weight", "Freight"]}
            widths={["5%", "11%", "14%", "17%"]}
            right={[6]}
            rows={trips.map((r, i) => [i + 1, r.lr, day(r.date), r.vehicle, r.route, r.weight, r.amount ? inr(num(r.amount)) : ""])}
          />
        </div>
        <div className="relative">
          <Totals
            inWords={total ? words(paid ? total : total - num(v.advance)) : undefined}
            rows={[
              ["Freight", inr(freight)],
              ...(num(v.detention) ? [["Detention / halting", inr(num(v.detention))] as [string, string]] : []),
              ...(num(v.loading) ? [["Loading / unloading", inr(num(v.loading))] as [string, string]] : []),
              ...(num(v.other) ? [["Other charges", inr(num(v.other))] as [string, string]] : []),
              ...(gst ? [[`GST @ ${num(v.gstRate)}%`, inr(gst)] as [string, string]] : []),
              ...(num(v.advance) && !paid ? [["Advance received", `- ${inr(num(v.advance))}`] as [string, string]] : []),
              [paid ? "Total paid" : "Balance due", inr(paid ? total : total - num(v.advance))],
            ]}
          />
          <PaidStamp show={paid} slam={slam} caption={day(v.paidOn) || undefined} className="left-[38%] top-2" />
        </div>
        {v.gstMode !== CHARGED ? (
          <Note>
            {v.gstMode === "No GST" ? "No GST is charged on this bill." : "GST on this freight is payable by the recipient of the service under the reverse charge mechanism."}
          </Note>
        ) : null}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Box label="Pay to">
            <p className="font-medium">{v.acName || " "}</p>
            <p className="text-[11px] text-[#5b5549]">{v.bank}</p>
            <p className="text-[11px] text-[#5b5549]">{[v.acNo && `A/c ${v.acNo}`, v.ifsc && `IFSC ${v.ifsc}`].filter(Boolean).join("  ·  ")}</p>
            <p className="text-[11px] text-[#5b5549]">{v.upi && `UPI ${v.upi}`}</p>
          </Box>
          <Box label="Notes">
            <p className="whitespace-pre-line text-[11px]">{v.notes || " "}</p>
          </Box>
        </div>
        <Sign labels={["Customer's acknowledgement", `For ${v.co || "the transporter"}`]} />
      </>
    );
  },
};

export default function Tool() {
  return <Workbench def={def} />;
}

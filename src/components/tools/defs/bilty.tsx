"use client";

import { Box, Head, KV, Note, Party, Sign, Tbl, Totals, company, day, inr, num, words, type ToolDef } from "../doc-kit";
import { Workbench } from "../workbench";

const co = company("Transporter", ["Shree Balaji Roadlines", "Transport Nagar, Ring Road No. 1\nRaipur, Chhattisgarh 492001", "98765 43210", "22ABCDE1234F1Z5"]);

const def: ToolDef = {
  slug: "bilty-format",
  tablesAfter: 4,
  file: (v) => `LR-${v.lrNo || "bilty"}`,
  defaults: { payType: "To Pay", gstBy: "Consignee", copy: "Consignor copy" },
  sections: [
    co.section,
    {
      title: "Consignment",
      fields: [
        { key: "lrNo", label: "LR / Bilty no." },
        { key: "date", label: "Date", type: "date" },
        { key: "from", label: "From" },
        { key: "to", label: "To" },
        { key: "vehicle", label: "Vehicle no." },
        { key: "driver", label: "Driver name" },
        { key: "driverPhone", label: "Driver phone" },
        { key: "ewb", label: "E-way bill no." },
        { key: "invoice", label: "Party invoice no." },
        { key: "value", label: "Declared value (₹)", type: "number" },
        { key: "copy", label: "Copy", type: "select", options: ["Consignor copy", "Consignee copy", "Driver copy", "Office copy"], wide: true },
      ],
    },
    {
      title: "Consignor (sender)",
      fields: [
        { key: "crName", label: "Name", wide: true },
        { key: "crAddr", label: "Address", type: "textarea" },
        { key: "crGst", label: "GSTIN" },
        { key: "crPhone", label: "Phone" },
      ],
    },
    {
      title: "Consignee (receiver)",
      fields: [
        { key: "ceName", label: "Name", wide: true },
        { key: "ceAddr", label: "Address", type: "textarea" },
        { key: "ceGst", label: "GSTIN" },
        { key: "cePhone", label: "Phone" },
      ],
    },
    {
      title: "Freight",
      fields: [
        { key: "freight", label: "Freight (₹)", type: "number" },
        { key: "hamali", label: "Loading / hamali (₹)", type: "number" },
        { key: "other", label: "Other charges (₹)", type: "number" },
        { key: "advance", label: "Advance received (₹)", type: "number" },
        { key: "payType", label: "Payment", type: "select", options: ["To Pay", "Paid", "To Be Billed"] },
        { key: "gstBy", label: "GST payable by", type: "select", options: ["Consignee", "Consignor", "Transporter"] },
        { key: "remarks", label: "Remarks", type: "textarea" },
      ],
    },
  ],
  tables: [
    {
      key: "goods",
      title: "Goods",
      add: "Add goods line",
      columns: [
        { key: "desc", label: "Description", wide: true },
        { key: "pkgs", label: "Packages" },
        { key: "packing", label: "Packing" },
        { key: "actual", label: "Actual weight (kg)", type: "number" },
        { key: "charged", label: "Charged weight (kg)", type: "number" },
      ],
    },
  ],
  sample: {
    v: {
      ...co.sample,
      lrNo: "1048",
      date: "2026-12-06",
      from: "Raipur",
      to: "Nagpur",
      vehicle: "CG 04 MX 2217",
      driver: "Ramesh Kumar",
      driverPhone: "91234 56780",
      ewb: "3210 4567 8901",
      invoice: "INV-2291",
      value: "185000",
      crName: "Mahamaya Steel Traders",
      crAddr: "Plot 14, Urla Industrial Area\nRaipur, Chhattisgarh",
      crGst: "22AAACM1234A1Z2",
      crPhone: "97700 11223",
      ceName: "Vidarbha Hardware Stores",
      ceAddr: "Gandhibagh Main Road\nNagpur, Maharashtra",
      ceGst: "27AAACV5678B1Z9",
      cePhone: "98220 33445",
      freight: "14500",
      hamali: "600",
      other: "150",
      advance: "5000",
      remarks: "Handle with care. Delivery at godown, unloading by consignee.",
    },
    t: {
      goods: [
        { desc: "MS angles, 40 x 40 mm", pkgs: "120", packing: "Bundles", actual: "6200", charged: "6200" },
        { desc: "GI wire coils", pkgs: "35", packing: "Coils", actual: "1750", charged: "1800" },
      ],
    },
  },
  Doc: ({ v, t, logo }) => {
    const goods = t.goods ?? [];
    const total = num(v.freight) + num(v.hamali) + num(v.other);
    const sum = (k: string) => goods.reduce((a, r) => a + num(r[k]), 0);
    return (
      <>
        <Head
          v={v}
          logo={logo}
          title="Lorry Receipt"
          meta={[
            ["LR no.", v.lrNo],
            ["Date", day(v.date)],
            ["", v.copy],
          ]}
        />
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Party label="Consignor" name={v.crName} addr={v.crAddr} lines={[v.crGst && `GSTIN: ${v.crGst}`, v.crPhone && `Phone: ${v.crPhone}`]} />
          <Party label="Consignee" name={v.ceName} addr={v.ceAddr} lines={[v.ceGst && `GSTIN: ${v.ceGst}`, v.cePhone && `Phone: ${v.cePhone}`]} />
        </div>
        <div className="mt-3">
          <KV
            items={[
              ["From", v.from],
              ["To", v.to],
              ["Vehicle no.", v.vehicle],
              ["Driver", [v.driver, v.driverPhone].filter(Boolean).join(", ")],
              ["E-way bill no.", v.ewb],
              ["Invoice no.", v.invoice],
              ["Declared value", v.value ? inr(num(v.value)) : ""],
              ["Payment", v.payType],
            ]}
          />
        </div>
        <div className="mt-4">
          <Tbl
            head={["#", "Description of goods", "Packages", "Packing", "Actual wt (kg)", "Charged wt (kg)"]}
            widths={["6%", "38%"]}
            right={[4, 5]}
            rows={[
              ...goods.map((r, i) => [i + 1, r.desc, r.pkgs, r.packing, r.actual, r.charged]),
              ["", <b key="t">Total</b>, <b key="p">{sum("pkgs") || ""}</b>, "", <b key="a">{sum("actual") || ""}</b>, <b key="c">{sum("charged") || ""}</b>],
            ]}
          />
        </div>
        <Totals
          inWords={total - num(v.advance) > 0 ? words(total - num(v.advance)) : undefined}
          rows={[
            ["Freight", inr(num(v.freight))],
            ["Loading / hamali", inr(num(v.hamali))],
            ["Other charges", inr(num(v.other))],
            ["Advance", `- ${inr(num(v.advance))}`],
            [v.payType === "Paid" ? "Balance" : "To pay", inr(total - num(v.advance))],
          ]}
        />
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Box label="GST on freight payable by">{v.gstBy}</Box>
          <Box label="Remarks">{v.remarks || " "}</Box>
        </div>
        <Note>
          Goods are carried at owner&apos;s risk. The transporter is not responsible for leakage, breakage or damage caused by defective packing. Delivery is given against the consignee copy. Subject to the jurisdiction of the courts where the transporter is based.
        </Note>
        <Sign labels={["Consignor's signature", "Driver's signature", `For ${v.co || "the transporter"}`]} />
      </>
    );
  },
};

export default function Tool() {
  return <Workbench def={def} />;
}

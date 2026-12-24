"use client";

import { track } from "@/components/site/analytics";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Download, ImagePlus, Plus, RotateCcw, Trash2 } from "lucide-react";

import { cn } from "@/lib/utils";

import type { Field, Rows, ToolDef, Values } from "./doc-kit";

const INPUT =
  "mt-1.5 block min-h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-[0.92rem] placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
const ACCENTS = ["#17130e", "#e73b24", "#1d4ed8", "#0f766e", "#7c3aed", "#b45309"];
const SHEET = 794; // px, A4 at 96 dpi; matches .tool-sheet

function Input({ field, value, sample, onChange }: { field: Field; value: string; sample?: string; onChange: (v: string) => void }) {
  const shared = { value, onChange: (e: { target: { value: string } }) => onChange(e.target.value), className: INPUT };
  if (field.type === "select") {
    return (
      <select {...shared}>
        {field.options?.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    );
  }
  if (field.type === "textarea") return <textarea {...shared} rows={2} placeholder={sample} />;
  return (
    <input
      {...shared}
      type={field.type === "date" || field.type === "time" ? field.type : "text"}
      inputMode={field.type === "number" ? "decimal" : undefined}
      placeholder={sample}
    />
  );
}

/** The form on the left, the live A4 document on the right. Nothing leaves the browser. */
export function Workbench({ def }: { def: ToolDef }) {
  const tables = def.tables ?? [];
  const blank = () => Object.fromEntries(tables.map((tb) => [tb.key, [{}]])) as Rows;
  const [v, setV] = useState<Values>(def.defaults ?? {});
  const [t, setT] = useState<Rows>(blank);
  const [loaded, setLoaded] = useState(false);
  const [slam, setSlam] = useState(false);
  const [scale, setScale] = useState(0);
  const [height, setHeight] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const store = `ashwa-tool-${def.slug}`;

  // Work is kept in this browser only, so a refresh does not lose it.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(store) ?? "null");
      if (saved) {
        setV(saved.v);
        setT({ ...blank(), ...saved.t });
      }
    } catch {}
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(store, JSON.stringify({ v, t }));
    } catch {}
  }, [loaded, store, v, t]);

  useEffect(() => {
    const fit = () => {
      if (!frame.current || !sheet.current) return;
      const h = sheet.current.offsetHeight;
      const byWidth = frame.current.clientWidth / SHEET;
      // Beside the form the whole page should stay in view, down to a size that is still readable.
      const byHeight = matchMedia("(min-width: 1024px)").matches ? Math.max(0.6, (innerHeight - 190) / h) : 1;
      setScale(Math.min(1, byWidth, byHeight));
      setHeight(h);
    };
    const sizes = new ResizeObserver(fit);
    sizes.observe(frame.current!);
    sizes.observe(sheet.current!);
    addEventListener("resize", fit);
    return () => {
      sizes.disconnect();
      removeEventListener("resize", fit);
    };
  }, []);

  // Until something is typed, the preview shows the sample so the page never opens on a blank sheet.
  const fields = def.sections.flatMap((s) => s.fields);
  const pristine =
    !fields.some((f) => f.type !== "select" && v[f.key] && v[f.key] !== def.defaults?.[f.key]) &&
    !tables.some((tb) => t[tb.key]?.some((r) => Object.values(r).some(Boolean)));
  const dv: Values = pristine ? { ...def.sample.v, ...Object.fromEntries(Object.entries(v).filter(([, x]) => x)) } : v;
  const dt: Rows = pristine ? (def.sample.t ?? {}) : t;
  const paid = dv.paid === "1";
  const on = (x: { when?: (v: Values) => boolean }) => !x.when || x.when(dv);

  const set = (key: string, value: string) => setV((s) => ({ ...s, [key]: value }));
  const setCell = (table: string, row: number, key: string, value: string) =>
    setT((s) => ({ ...s, [table]: s[table].map((r, i) => (i === row ? { ...r, [key]: value } : r)) }));

  const pickLogo = (file?: File) => {
    if (!file || file.size > 400_000) return; // large images would not fit in browser storage
    const reader = new FileReader();
    reader.onload = () => set("_logo", String(reader.result));
    reader.readAsDataURL(file);
  };

  const download = () => {
    // Browsers name the saved PDF after the page title.
    const title = document.title;
    document.title = def.file(dv);
    window.addEventListener("afterprint", () => (document.title = title), { once: true });
    track("pdf_download", { tool: def.slug });
    dispatchEvent(new Event("ashwa:pdf"));
    window.print();
  };

  const section = (s: ToolDef["sections"][number]) => (
          <fieldset key={s.title} className="p-5 sm:p-6">
            <legend className="float-left mb-4 w-full text-base font-semibold">{s.title}</legend>
            <div className="clear-both grid grid-cols-2 gap-x-3 gap-y-3.5">
              {s.fields.filter(on).map((f) => (
                <label key={f.key} className={cn("block text-[0.8125rem] font-medium", (f.wide || f.type === "textarea") && "col-span-2")}>
                  {f.label}
                  <Input field={f} value={v[f.key] ?? ""} sample={def.sample.v[f.key]} onChange={(x) => set(f.key, x)} />
                </label>
              ))}
            </div>
          </fieldset>
  );
  const table = (tb: NonNullable<ToolDef["tables"]>[number]) => (
          <fieldset key={tb.key} className="p-5 sm:p-6">
            <legend className="float-left mb-4 w-full text-base font-semibold">{tb.title}</legend>
            <div className="clear-both">
              {(t[tb.key] ?? []).map((row, i) => (
                <div key={i} className="relative grid grid-cols-2 gap-x-3 gap-y-3 border-b border-dashed border-border pb-4 pr-10 pt-4 first:pt-0">
                  {tb.columns.map((c) => (
                    <label key={c.key} className={cn("block text-[0.78rem] font-medium", c.wide && "col-span-2")}>
                      {c.label}
                      <Input field={c} value={row[c.key] ?? ""} sample={def.sample.t?.[tb.key]?.[i]?.[c.key]} onChange={(x) => setCell(tb.key, i, c.key, x)} />
                    </label>
                  ))}
                  <button
                    type="button"
                    aria-label="Remove row"
                    disabled={t[tb.key].length === 1}
                    onClick={() => setT((s) => ({ ...s, [tb.key]: s[tb.key].filter((_, k) => k !== i) }))}
                    className="absolute -right-1 bottom-4 grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-destructive disabled:opacity-30"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setT((s) => ({ ...s, [tb.key]: [...(s[tb.key] ?? []), {}] }))}
                className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-input px-3.5 text-sm font-medium transition-colors hover:border-foreground"
              >
                <Plus className="size-4" />
                {tb.add}
              </button>
            </div>
          </fieldset>
  );
  // Line items sit where they belong in the paper, not always last.
  const cut = def.tablesAfter ?? def.sections.length;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] print:block">
      <form className="divide-y divide-border rounded-2xl border border-border bg-card print:hidden" onSubmit={(e) => e.preventDefault()}>
        {def.sections.slice(0, cut).filter(on).map(section)}
        {tables.filter(on).map(table)}
        {def.sections.slice(cut).filter(on).map(section)}
        <fieldset className="p-5 sm:p-6">
          <legend className="float-left mb-4 w-full text-base font-semibold">Look</legend>
          <div className="clear-both flex flex-wrap items-center gap-x-5 gap-y-4">
            <div className="flex items-center gap-2" role="radiogroup" aria-label="Accent colour">
              {ACCENTS.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={(v._accent ?? ACCENTS[0]) === c}
                  aria-label={`Colour ${c}`}
                  onClick={() => set("_accent", c)}
                  style={{ background: c }}
                  className="size-7 rounded-full ring-offset-2 ring-offset-card transition-shadow aria-checked:ring-2 aria-checked:ring-foreground"
                />
              ))}
            </div>
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-input px-3.5 text-sm font-medium transition-colors hover:border-foreground">
              <ImagePlus className="size-4" />
              {v._logo ? "Change logo" : "Add logo"}
              <input type="file" accept="image/*" className="sr-only" onChange={(e) => pickLogo(e.target.files?.[0])} />
            </label>
            {v._logo ? (
              <button type="button" onClick={() => set("_logo", "")} className="text-sm text-muted-foreground underline-offset-4 hover:underline">
                Remove logo
              </button>
            ) : null}
            {def.paid ? (
              <label className="flex w-full cursor-pointer items-center justify-between gap-4 border-t border-border pt-4 text-sm font-medium">
                {def.paid}
                <input
                  type="checkbox"
                  role="switch"
                  checked={paid}
                  onChange={(e) => {
                    set("paid", e.target.checked ? "1" : "0");
                    setSlam(e.target.checked);
                  }}
                  className="h-6 w-11 cursor-pointer appearance-none rounded-full bg-input transition-colors before:block before:size-5 before:translate-x-0.5 before:translate-y-0.5 before:rounded-full before:bg-white before:shadow before:transition-transform checked:bg-[#16a34a] checked:before:translate-x-[1.375rem]"
                />
              </label>
            ) : null}
          </div>
        </fieldset>
      </form>

      <div className="lg:sticky lg:top-24">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <p className="text-sm text-muted-foreground">
            {pristine ? "Sample shown. Start typing and it becomes yours." : "Live preview, A4."}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setV(def.defaults ?? {});
                setT(blank());
              }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-foreground/20 px-4 text-sm font-medium transition-colors hover:border-foreground"
            >
              <RotateCcw className="size-4" />
              Clear
            </button>
            <button
              type="button"
              onClick={download}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-200 hover:bg-[#cf2f1a] active:scale-[0.98]"
            >
              <Download className="size-4" />
              Download PDF
            </button>
          </div>
        </div>
        <div ref={frame} className="overflow-hidden print:overflow-visible" style={{ minHeight: scale ? undefined : 480 }}>
          <div
            style={{ height: scale ? height * scale : undefined, width: scale ? SHEET * scale : undefined }}
            className="tool-frame mx-auto overflow-hidden rounded-xl bg-white shadow-lift print:!h-auto print:!w-auto"
          >
            <div
              ref={sheet}
              className="tool-sheet relative bg-white p-11 font-sans text-[12px] leading-[1.45] text-[#17130e]"
              style={{ transform: `scale(${scale})`, opacity: scale ? 1 : 0, "--accent": v._accent ?? ACCENTS[0] } as CSSProperties}
            >
              <def.Doc v={dv} t={dt} logo={v._logo ?? ""} paid={paid} slam={slam} />
            </div>
          </div>
        </div>
        {/* On a phone the preview is far below the form, so the action stays in reach. */}
        <button
          type="button"
          onClick={download}
          className="fixed inset-x-4 bottom-4 z-40 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary font-medium text-primary-foreground shadow-float active:scale-[0.98] lg:hidden print:hidden"
        >
          <Download className="size-4" />
          Download PDF
        </button>
        <p className="mt-3 text-[0.8125rem] text-muted-foreground print:hidden">
          Download opens your browser&apos;s print window: choose &quot;Save as PDF&quot;. Your details stay in this browser and are never sent to us.
        </p>
      </div>
    </div>
  );
}

"use client";

import { track } from "@/components/site/analytics";
import { useState, type FormEvent } from "react";

import { CONTACT } from "@/lib/site";
import { cn } from "@/lib/utils";

const FIELD =
  "mt-2 block min-h-12 w-full rounded-xl border border-input bg-card px-4 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25";

const FLEET_SIZES = ["1 to 5", "6 to 20", "21 to 50", "51 to 200", "More than 200"];
const OPERATIONS = [
  "Trucks and logistics",
  "School or college buses",
  "Rental cars or bikes",
  "Staff transport",
  "Delivery fleet",
  "Construction or equipment",
  "Municipal or waste collection",
  "GPS dealer or installer",
  "Something else",
];

const SUBJECT = { demo: "Demo request", partner: "Partner enquiry", quote: "Quote request", contact: "Website enquiry" };
const SEND = { demo: "Request my demo", partner: "Send enquiry", quote: "Request my quote", contact: "Send enquiry" };

/**
 * shortcut: no form backend exists yet, so this hands the details to the visitor's own
 * email app or to WhatsApp, whichever button they press. Swap handleSubmit for a POST when an endpoint exists.
 */
export function LeadForm({ email, intent }: { email: string; intent: keyof typeof SUBJECT }) {
  const [sent, setSent] = useState<"email" | "whatsapp" | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const subject = SUBJECT[intent];
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "whatsapp" ? "whatsapp" : "email";
    const body = [
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Company: ${get("company")}`,
      `Vehicles: ${get("size")}`,
      `Operation: ${get("operation")}`,
      "",
      get("message"),
    ].join("\n");
    if (via === "whatsapp") {
      window.open(`${CONTACT.whatsapp}?text=${encodeURIComponent(`${subject}\n${body}`)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(
        `${subject}: ${get("company") || get("name")}`,
      )}&body=${encodeURIComponent(body)}`;
    }
    track("generate_lead", { intent, via });
    setSent(via);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-lift md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name
          <input name="name" required autoComplete="name" className={FIELD} />
        </label>
        <label className="block text-sm font-medium">
          Phone number
          <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" className={FIELD} />
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          Company, school or organisation
          <input name="company" autoComplete="organization" className={FIELD} />
        </label>
        <label className="block text-sm font-medium">
          Number of vehicles
          <select name="size" defaultValue={FLEET_SIZES[1]} className={FIELD}>
            {FLEET_SIZES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          What you run
          <select name="operation" defaultValue={OPERATIONS[0]} className={FIELD}>
            {OPERATIONS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          Anything we should know
          <textarea
            name="message"
            rows={4}
            placeholder="Which modules interest you, devices you already have, when you want to start."
            className={cn(FIELD, "py-3")}
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          value="email"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 font-medium text-primary-foreground transition-[background-color,transform] duration-200 hover:bg-[#cf2f1a] active:scale-[0.98]"
        >
          {SEND[intent]}
        </button>
        <button
          type="submit"
          value="whatsapp"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/20 px-6 font-medium transition-[border-color,transform] duration-200 hover:border-foreground active:scale-[0.98]"
        >
          Send on WhatsApp
        </button>
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">
        {sent === "whatsapp"
          ? "WhatsApp should now be open with the details filled in. Press send there to reach us."
          : sent === "email"
            ? `Your email app should now be open with the details filled in. If nothing opened, write to ${email}.`
            : "The first button opens your email app, the second opens WhatsApp, each with the details filled in."}
      </p>
      <p className="mt-3 border-t border-border pt-4 text-sm text-muted-foreground">
        Prefer to talk? Call{" "}
        <a href={CONTACT.phoneHref} className="font-medium text-foreground underline underline-offset-4">
          {CONTACT.phone}
        </a>{" "}
        or{" "}
        <a href={CONTACT.phone2Href} className="font-medium text-foreground underline underline-offset-4">
          {CONTACT.phone2}
        </a>
        .
      </p>
    </form>
  );
}

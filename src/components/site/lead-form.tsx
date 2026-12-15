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

/** The form is much taller than the message that replaces it, so bring the message into view. */
const showMessage = (el: HTMLDivElement | null) => el?.scrollIntoView({ block: "center" });

/** Posts to /api/lead, which emails the enquiry. If that fails, the visitor gets the direct contacts. */
export function LeadForm({ email, intent }: { email: string; intent: "demo" | "contact" | "partner" }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, intent }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { intent });
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent") {
    return (
      <div ref={showMessage} role="status" className="rounded-2xl border border-border bg-card p-6 shadow-lift md:p-8">
        <h2 className="display-3">Thank you. We have your details.</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Our team will call or write to you. If it is urgent, call {CONTACT.phone} or write to {email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-lift md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name
          <input name="name" required maxLength={120} autoComplete="name" className={FIELD} />
        </label>
        <label className="block text-sm font-medium">
          Phone number
          <input name="phone" required type="tel" inputMode="tel" minLength={7} maxLength={30} autoComplete="tel" className={FIELD} />
        </label>
        <label className="block text-sm font-medium">
          Email (optional)
          <input name="email" type="email" autoComplete="email" maxLength={120} className={FIELD} />
        </label>
        <label className="block text-sm font-medium">
          Company, school or organisation
          <input name="company" maxLength={120} autoComplete="organization" className={FIELD} />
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
            maxLength={4000}
            placeholder="Which modules interest you, devices you already have, when you want to start."
            className={cn(FIELD, "py-3")}
          />
        </label>
      </div>
      {/* Trap for bots: people never see or reach this field. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 font-medium text-primary-foreground transition-[background-color,transform] duration-200 hover:bg-[#cf2f1a] active:scale-[0.98] disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending" : intent === "demo" ? "Request my demo" : "Send enquiry"}
      </button>
      <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">
        {state === "failed"
          ? `We could not send this just now. Please try again, or write to ${email} or call ${CONTACT.phone}.`
          : "We use these details only to reply to your enquiry."}
      </p>
    </form>
  );
}

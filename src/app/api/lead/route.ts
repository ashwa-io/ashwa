import { getCloudflareContext } from "@opennextjs/cloudflare";

import { CONTACT } from "@/lib/site";

/**
 * Emails a website enquiry to the Ashwa inbox through Cloudflare Email Service.
 * The LEADS binding in wrangler.jsonc can only send to that one address.
 */

interface LeadsEnv {
  LEADS?: {
    send(message: { to: string; from: { email: string; name: string }; replyTo?: string; subject: string; text: string }): Promise<unknown>;
  };
  LEAD_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const SUBJECTS = { demo: "Demo request", partner: "Partner enquiry", contact: "Website enquiry" };
const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

const reply = (status: number) => Response.json({ ok: status === 200 }, { status });

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) return reply(413);
  let body: Record<string, unknown>;
  try {
    body = Object(await request.json());
  } catch {
    return reply(400);
  }
  const get = (key: string, max = 120) => String(body[key] ?? "").trim().slice(0, max);
  const line = (key: string) => get(key).replace(/\s+/g, " ");

  // Hidden field that people never see. Bots fill it, and get a normal answer.
  if (get("website")) return reply(200);

  const name = line("name");
  const phone = line("phone");
  const email = line("email");
  if (!name || phone.replace(/\D/g, "").length < 7 || (email && !EMAIL.test(email))) return reply(400);

  try {
    const env = getCloudflareContext().env as unknown as LeadsEnv;
    const key = request.headers.get("cf-connecting-ip") ?? "unknown";
    if (env.LEAD_LIMIT && !(await env.LEAD_LIMIT.limit({ key })).success) return reply(429);
    if (!env.LEADS) throw new Error("LEADS email binding is missing");

    const intent = get("intent");
    const subject = Object.hasOwn(SUBJECTS, intent) ? SUBJECTS[intent as keyof typeof SUBJECTS] : SUBJECTS.contact;
    await env.LEADS.send({
      to: CONTACT.email,
      from: { email: "website@ashwa.io", name: "Ashwa website" },
      ...(email ? { replyTo: email } : {}),
      subject: `${subject}: ${line("company") || name}`,
      text: [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "not given"}`,
        `Company: ${line("company") || "not given"}`,
        `Vehicles: ${line("size")}`,
        `Operation: ${line("operation")}`,
        "",
        get("message", 4000),
      ].join("\n"),
    });
    return reply(200);
  } catch (error) {
    // The visitor sees the direct email and phone number instead. No personal details are logged.
    console.error("Lead email failed:", (error as { code?: string }).code, (error as Error).message);
    return reply(502);
  }
}

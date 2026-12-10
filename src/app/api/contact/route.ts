import { NextResponse } from "next/server";
import { contactSchema, type ContactResponse } from "@/lib/contact-schema";
import { CONTACT_EMAIL } from "@/lib/site";

const RESEND_URL = "https://api.resend.com/emails";
// Resend's shared sender. It delivers only to the Resend account owner's address.
const FROM = "Portfolio <onboarding@resend.dev>";
const SEND_TIMEOUT_MS = 10_000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED_IPS = 1000;

// Best effort: each serverless instance keeps its own counts.
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (recentRequests.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return true;
  if (recentRequests.size >= MAX_TRACKED_IPS) {
    const oldestIp = recentRequests.keys().next().value;
    if (oldestIp !== undefined) recentRequests.delete(oldestIp);
  }
  recentRequests.set(ip, [...recent, now]);
  return false;
}

function reply(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-real-ip") ?? "unknown";
  if (isRateLimited(ip)) {
    return reply({ success: false, error: "Too many messages. Please try again later." }, 429);
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return reply({ success: false, error: parsed.error.issues[0]?.message ?? "Invalid message." }, 400);
  }

  const { name, email, message, website } = parsed.data;
  if (website) return reply({ success: true }, 200); // Don't tell the bot it was caught.

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not configured");
    return reply({ success: false, error: "The form is unavailable right now." }, 503);
  }

  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error("Contact form: Resend rejected the message", response.status, await response.text());
      return reply({ success: false, error: "Your message couldn't be sent." }, 502);
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend", error);
    return reply({ success: false, error: "Your message couldn't be sent." }, 502);
  }

  return reply({ success: true }, 200);
}

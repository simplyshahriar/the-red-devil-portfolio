import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Honeypot design: silently succeed on _contact_check field presence
// to avoid teaching bots while still blocking spam.
// Returns success: true for honeypot hits — this is intentional
// to not confirm the endpoint exists to attackers (see M-1 finding).
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "60 s"),
  analytics: false,
});

type Body = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  _contact_check?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function stripCRLF(input: string): string {
  return input.replace(/[\r\n]/g, "");
}

export async function POST(req: Request) {
  // Rate limiting - use Vercel's forwarded IP via limit() options
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "anonymous";
  const { success: rateLimitOk } = await ratelimit.limit(ip, { ip });
  if (!rateLimitOk) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many requests. Please wait a minute and try again.",
      },
      { status: 429 },
    );
  }

  let body: Body;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = typeof body.name === "string" ? stripCRLF(body.name.trim()) : "";
  const email = typeof body.email === "string" ? stripCRLF(body.email.trim()) : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const _contact_check = typeof body._contact_check === "string" ? body._contact_check.trim() : "";

  // Honeypot: silently succeed to avoid teaching bots
  if (_contact_check) {
    return NextResponse.json({ success: true, message: "Message received." });
  }

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json(
      {
        success: false,
        message: "Please enter a name between 2 and 80 characters.",
      },
      { status: 400 },
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { success: false, message: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      {
        success: false,
        message: "Please enter a message between 10 and 3000 characters.",
      },
      { status: 400 },
    );
  }

  // Send email via Resend
  try {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL!,
      replyTo: email,
      subject: `New message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      { success: false, message: "Unable to send your message right now." },
      { status: 500 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Thanks — your message was received. I'll get back to you soon.",
  });
}

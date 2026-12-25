import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquirySchema";
import { checkDurableRateLimit } from "@/lib/rateLimiter";

export const runtime = "nodejs";

function extractClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "127.0.0.1";
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "INVALID_JSON",
        message: "Request body must be valid JSON.",
      },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "VALIDATION_ERROR",
        message: parsed.error.issues[0]?.message ?? "Please verify all required enquiry fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // Honeypot rejection without leaking bot detection logic
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "VALIDATION_ERROR",
        message: "Unable to accept automated submission.",
      },
      { status: 400 },
    );
  }

  const ip = extractClientIp(request);
  const dedupeSeed = `${ip}|${parsed.data.phone}|${parsed.data.modelSlug}|${parsed.data.enquiryType}`;
  const fingerprint = crypto.createHash("sha256").update(dedupeSeed).digest("hex");
  const rate = await checkDurableRateLimit(ip, fingerprint);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: rate.duplicate ? "DUPLICATE_ENQUIRY" : "RATE_LIMITED",
        message: rate.duplicate
          ? "An identical enquiry was just received. Please wait 30 seconds before resubmitting."
          : "Too many enquiry requests from your address. Please try again in a minute.",
        retryAfterSeconds: rate.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds),
          "X-RateLimit-Limit": "12",
          "X-RateLimit-Remaining": "0",
        },
      },
    );
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const resendTo = process.env.ENQUIRY_RECIPIENT_EMAIL?.trim();

  // Honest unconfigured boundary: never simulate a dealership confirmation
  if (!webhookUrl && !(resendKey && resendTo)) {
    return NextResponse.json(
      {
        ok: false,
        error: "SERVICE_UNCONFIGURED",
        message:
          "Enquiry forwarding is not yet configured on this deployment (missing CRM webhook or Resend credentials). No dealership appointment has been booked. Use the official Royal Enfield India portal or authorised dealer contact details directly.",
        officialUrl: "https://www.royalenfield.com/in/en/forms/book-a-test-ride/",
      },
      {
        status: 503,
        headers: {
          "X-RateLimit-Limit": "12",
          "X-RateLimit-Remaining": String(rate.remaining),
        },
      },
    );
  }

  const ticketId = `RE-ENQ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const payload = {
    ticketId,
    receivedAt: new Date().toISOString(),
    enquiryType: parsed.data.enquiryType,
    modelSlug: parsed.data.modelSlug,
    preferredCity: parsed.data.preferredCity,
    preferredDealer: parsed.data.preferredDealer || null,
    preferredDate: parsed.data.preferredDate || null,
    preferredTime: parsed.data.preferredTime || null,
    fullName: parsed.data.fullName,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    currentMotorcycle: parsed.data.currentMotorcycle || null,
    notes: parsed.data.notes || null,
    consent: true,
  };

  try {
    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!upstream.ok) {
        throw new Error(`Webhook status ${upstream.status}`);
      }
    } else if (resendKey && resendTo) {
      const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "onboarding@resend.dev";
      const mailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [resendTo],
          subject: `[${ticketId}] Royal Enfield Showcase Enquiry — ${parsed.data.modelSlug} (${parsed.data.preferredCity})`,
          text: JSON.stringify(payload, null, 2),
        }),
      });
      if (!mailRes.ok) {
        throw new Error(`Resend status ${mailRes.status}`);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        status: "RECEIVED_PENDING_DEALER",
        ticketId,
        message:
          "Enquiry received and forwarded for review. Note: this is an acknowledgement of receipt only — dealership slot confirmation happens directly with the showroom.",
      },
      {
        status: 202,
        headers: {
          "X-RateLimit-Limit": "12",
          "X-RateLimit-Remaining": String(rate.remaining),
        },
      },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "UPSTREAM_DELIVERY_FAILED",
        message:
          "Your validated enquiry could not be delivered to the configured notification provider. Please contact an authorised dealership directly.",
      },
      { status: 502 },
    );
  }
}

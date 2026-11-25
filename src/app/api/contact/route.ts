import { NextResponse } from "next/server";
import {
  CONTACT_RECIPIENT,
  getContactCategory,
  isValidContactCategory,
} from "@/data/contact";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function formatSastTimestamp(date = new Date()): string {
  try {
    return (
      new Intl.DateTimeFormat("en-ZA", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Africa/Johannesburg",
      }).format(date) + " SAST"
    );
  } catch {
    return date.toISOString();
  }
}

export async function POST(request: Request) {
  let rawBody: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }
    rawBody = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const website = asTrimmedString(rawBody.website);
  if (website.length > 0) {
    return NextResponse.json({ ok: true, recipient: CONTACT_RECIPIENT });
  }

  const name = asTrimmedString(rawBody.name);
  const email = asTrimmedString(rawBody.email);
  const category = asTrimmedString(rawBody.category);
  const context = asTrimmedString(rawBody.context);
  const message = asTrimmedString(rawBody.message);

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2 || name.length > 120) {
    fieldErrors.name = "Please enter your name (2 to 120 characters).";
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!isValidContactCategory(category)) {
    fieldErrors.category = "Please select an enquiry category.";
  }

  if (context.length > 200) {
    fieldErrors.context = "Keep additional context under 200 characters.";
  }

  if (message.length < 10 || message.length > 4000) {
    fieldErrors.message =
      "Please enter a message between 10 and 4,000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const categoryObj = getContactCategory(category)!;
  const to = (process.env.CONTACT_TO_EMAIL || CONTACT_RECIPIENT).trim();
  const from = (
    process.env.CONTACT_FROM_EMAIL ||
    "Bryson Portfolio <contact@brysonmabilo.site>"
  ).trim();
  const submittedAt = formatSastTimestamp();
  const subject = `[${categoryObj.label}] ${context ? `${context} - ` : ""}${name}`;

  const textLines = [
    `New portfolio enquiry via brysonmabilo.site`,
    `----------------------------------------`,
    `Category:  ${categoryObj.label}`,
    `From:      ${name} <${email}>`,
    ...(context ? [`Details:   ${categoryObj.contextLabel}: ${context}`] : []),
    `Submitted: ${submittedAt}`,
    "",
    "Message:",
    message,
    "",
    `Reply directly to this email to respond to ${name} (${email}).`,
  ];
  const text = textLines.join("\n");

  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;color:#111111;max-width:620px;margin:0 auto;padding:24px;border:1px solid #e5e5e5;background:#ffffff;line-height:1.6;">
      <div style="margin-bottom:16px;">
        <span style="display:inline-block;padding:4px 10px;background:#fef2f2;border:1px solid #fecaca;color:#E5241D;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;">
          ${escapeHtml(categoryObj.label)}
        </span>
      </div>
      <h2 style="margin:0 0 18px;font-size:22px;font-weight:600;color:#111111;">
        New enquiry from ${escapeHtml(name)}
      </h2>
      <table style="border-collapse:collapse;width:100%;margin-bottom:22px;font-size:14px;">
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;color:#404045;width:170px;">From</td>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;font-weight:500;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;color:#404045;">Reply Email</td>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;">
            <a href="mailto:${escapeHtml(email)}" style="color:#E5241D;text-decoration:underline;">${escapeHtml(email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;color:#404045;">Category</td>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;">${escapeHtml(categoryObj.label)}</td>
        </tr>
        ${
          context
            ? `<tr>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;color:#404045;">${escapeHtml(categoryObj.contextLabel)}</td>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;">${escapeHtml(context)}</td>
        </tr>`
            : ""
        }
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;color:#404045;">Submitted</td>
          <td style="padding:9px 0;border-bottom:1px solid #ececec;color:#404045;">${escapeHtml(submittedAt)}</td>
        </tr>
      </table>
      <div style="padding:18px;background:#f7f7f7;border-left:3px solid #E5241D;white-space:pre-wrap;font-size:14px;color:#111111;">${escapeHtml(message)}</div>
      <div style="margin-top:22px;">
        <a href="${escapeHtml(replyHref)}" style="display:inline-block;padding:10px 18px;background:#111111;color:#ffffff;text-decoration:none;font-size:13px;font-weight:500;">
          Reply to ${escapeHtml(name)}
        </a>
      </div>
      <p style="margin:20px 0 0;font-size:12px;color:#6b7280;">
        Sent from the contact form on brysonmabilo.site
      </p>
    </div>
  `.trim();

  const fallbackMailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        error:
          "Direct server email delivery is not configured yet (RESEND_API_KEY missing). Use the prefilled email button below to send directly.",
        recipient: to,
        fallbackMailto,
      },
      { status: 503 }
    );
  }

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errBody = await resendRes.json().catch(() => null) as {
        message?: string;
        name?: string;
      } | null;
      console.error(
        `Resend API delivery failed: HTTP ${resendRes.status} (${errBody?.name || "error"}: ${errBody?.message || "unknown"})`
      );
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error:
            "Could not deliver your message right now. Please try again or use the prefilled email link.",
          recipient: to,
          fallbackMailto,
        },
        { status: 502 }
      );
    }

    const resendData = (await resendRes.json().catch(() => null)) as {
      id?: string;
    } | null;

    return NextResponse.json({
      ok: true,
      id: resendData?.id ?? null,
      recipient: to,
      category: categoryObj.label,
    });
  } catch (err) {
    console.error(
      "Resend API request threw:",
      err instanceof Error ? err.message : "unknown error"
    );
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        error:
          "Could not deliver your message right now. Please try again or use the prefilled email link.",
        recipient: to,
        fallbackMailto,
      },
      { status: 502 }
    );
  }
}

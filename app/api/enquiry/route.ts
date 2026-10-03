import { NextResponse } from "next/server";

type EnquiryPayload = {
  name?: unknown;
  email?: unknown;
  projectType?: unknown;
  budget?: unknown;
  details?: unknown;
  website?: unknown;
};

const projectTypes = new Set([
  "Short-form Video Editing",
  "YouTube Video Editing",
  "Reels / Shorts",
  "Thumbnail Design",
  "Social Media Content",
  "Video Ads",
  "Other",
]);

const budgets = new Set([
  "Under $50",
  "$50 – $100",
  "$100 – $250",
  "$250 – $500",
  "$500+",
  "Not sure yet",
]);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  let payload: EnquiryPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  // Honeypot field. Real users never see/fill this.
  if (clean(payload.website)) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const name = clean(payload.name);
  const email = clean(payload.email).toLowerCase();
  const projectType = clean(payload.projectType);
  const budget = clean(payload.budget);
  const details = clean(payload.details);
  const submittedAt = new Date().toISOString();

  const errors: Record<string, string> = {};

  if (!name) errors.name = "Name is required.";
  if (!email) errors.email = "Email is required.";
  else if (!emailRegex.test(email)) errors.email = "Enter a valid email address.";
  if (!projectType) errors.projectType = "Select a project type.";
  else if (!projectTypes.has(projectType)) errors.projectType = "Select a valid project type.";
  if (!budget) errors.budget = "Select a budget range.";
  else if (!budgets.has(budget)) errors.budget = "Select a valid budget range.";
  if (!details) errors.details = "Project details are required.";
  else if (details.length < 20) errors.details = "Please add a little more detail.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ message: "Please fix the highlighted fields.", errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL || "whosvikas@gmail.com";

  if (!apiKey || !from) {
    return NextResponse.json(
      {
        message:
          "Email service is not configured yet. Add RESEND_API_KEY and RESEND_FROM_EMAIL in Vercel.",
      },
      { status: 500 },
    );
  }

  const subject = `New portfolio enquiry — ${projectType} — ${name}`;
  const plainText = [
    "New portfolio enquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Project Type: ${projectType}`,
    `Budget: ${budget}`,
    `Submitted: ${submittedAt}`,
    "",
    "Project Details:",
    details,
  ].join("\n");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#080604;color:#fff7ed;padding:28px;border-radius:18px;line-height:1.55">
      <p style="color:#f7c76b;text-transform:uppercase;letter-spacing:.14em;font-size:12px;margin:0 0 12px">New portfolio enquiry</p>
      <h1 style="font-size:24px;line-height:1.2;margin:0 0 24px;color:#fff7ed">${escapeHtml(projectType)} from ${escapeHtml(name)}</h1>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
        <tr><td style="color:#b9aa92;padding:8px 0">Name</td><td style="color:#fff7ed;padding:8px 0">${escapeHtml(name)}</td></tr>
        <tr><td style="color:#b9aa92;padding:8px 0">Email</td><td style="color:#fff7ed;padding:8px 0">${escapeHtml(email)}</td></tr>
        <tr><td style="color:#b9aa92;padding:8px 0">Project Type</td><td style="color:#fff7ed;padding:8px 0">${escapeHtml(projectType)}</td></tr>
        <tr><td style="color:#b9aa92;padding:8px 0">Budget</td><td style="color:#fff7ed;padding:8px 0">${escapeHtml(budget)}</td></tr>
        <tr><td style="color:#b9aa92;padding:8px 0">Submitted</td><td style="color:#fff7ed;padding:8px 0">${escapeHtml(submittedAt)}</td></tr>
      </table>
      <div style="border-top:1px solid rgba(247,199,107,.18);padding-top:20px">
        <p style="color:#f7c76b;margin:0 0 8px;font-weight:700">Project Details</p>
        <p style="white-space:pre-wrap;margin:0;color:#fff7ed">${escapeHtml(details)}</p>
      </div>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      text: plainText,
      html,
      reply_to: email,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    console.error("Resend enquiry failed:", response.status, errorText);
    return NextResponse.json(
      { message: "Could not send the enquiry right now. Please email whosvikas@gmail.com directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thanks! Your enquiry has been sent. I'll get back to you soon.",
  });
}

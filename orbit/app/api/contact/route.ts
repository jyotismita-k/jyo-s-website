import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  details?: string;
};

const toEmail = process.env.CONTACT_TO_EMAIL || "jyotismita.khataniar@gmail.com";
const fromEmail = process.env.CONTACT_FROM_EMAIL || "Website Leads <onboarding@resend.dev>";

export async function POST(request: Request) {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return NextResponse.json(
      { error: "Missing RESEND_API_KEY environment variable." },
      { status: 500 },
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const company = payload.company?.trim() || "Not provided";
  const service = payload.service?.trim();
  const details = payload.details?.trim();

  if (!name || !email || !service || !details) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }

  const resend = new Resend(resendApiKey);

  try {
    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New consulting inquiry from ${name}`,
      text: [
        "New website lead",
        `Name: ${name}`,
        `Email: ${email}`,
        `Organization: ${company}`,
        `Service: ${service}`,
        "",
        "Project details:",
        details,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to send inquiry email at the moment." },
      { status: 500 },
    );
  }
}

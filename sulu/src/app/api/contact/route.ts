import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10).max(5000),
  company: z.string().optional(), // honeypot
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  const d = parsed.data;
  if (d.company) return NextResponse.json({ ok: true });
  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from) {
    return NextResponse.json({ error: "Email delivery isn't set up yet, so this message was not sent. Please write to the email address shown on this page." }, { status: 503 });
  }
  const { error } = await new Resend(key).emails.send({
    from, to, replyTo: d.email, subject: `Website enquiry: ${d.subject}`,
    text: `From: ${d.name} <${d.email}>\n\n${d.message}`,
  });
  if (error) return NextResponse.json({ error: "The message could not be sent. Please try again later." }, { status: 502 });
  return NextResponse.json({ ok: true });
}

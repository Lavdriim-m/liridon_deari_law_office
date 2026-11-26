import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

export const runtime = "nodejs";

const payloadSchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(200),
  phone: z.string().max(60).optional().default(""),
  subject: z.string().min(1).max(200),
  message: z.string().min(10).max(5000),
  locale: z.enum(["sq", "mk", "en"]).optional().default("sq"),
  website: z.string().optional().default(""),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot — silently drop bot submissions.
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.CONTACT_FROM ??
    "Avokat Liridon Deari <onboarding@resend.dev>";
  const to = process.env.CONTACT_INBOX ?? "liridon_deari@hotmail.com";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured");
    return NextResponse.json({ error: "email_not_configured" }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  const subject = `[liridondeari.com] ${data.subject}`;
  const text = [
    `Nga: ${data.name} <${data.email}>`,
    data.phone ? `Telefoni: ${data.phone}` : null,
    `Gjuha: ${data.locale}`,
    "",
    "Mesazhi:",
    data.message,
  ]
    .filter(Boolean)
    .join("\n");

  const html = renderHtml({
    name: data.name,
    email: data.email,
    phone: data.phone,
    locale: data.locale,
    subject: data.subject,
    message: data.message,
  });

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject,
      text,
      html,
    });

    if (error) {
      console.error("Resend send error", error);
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Resend send threw", err);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}

type RenderArgs = {
  name: string;
  email: string;
  phone: string;
  locale: string;
  subject: string;
  message: string;
};

function renderHtml(a: RenderArgs): string {
  const escape = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  const messageHtml = escape(a.message).replace(/\n/g, "<br/>");

  return `<!doctype html>
<html>
<body style="font-family: Georgia, 'Times New Roman', serif; background:#0B1022; color:#ECE6D5; margin:0; padding:24px;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#121732;border-top:1px solid #C8A15B;border-bottom:1px solid #C8A15B;">
    <tr>
      <td style="padding:30px 36px;border-bottom:1px solid rgba(200,161,91,0.35);">
        <div style="font-family: Georgia, 'Times New Roman', serif; text-transform:uppercase; letter-spacing:0.26em; font-size:11px; color:#C8A15B;">Zyra e Avokatisë Liridon Deari</div>
        <div style="font-family: Georgia, serif; font-size:24px; margin-top:8px; color:#ECE6D5;">Mesazh i ri · liridondeari.com</div>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 36px; color:#ECE6D5;">
        <div style="font-size:15px;line-height:1.75;">
          <strong style="color:#C8A15B;">Nga:</strong> ${escape(a.name)} &lt;${escape(a.email)}&gt;<br/>
          ${a.phone ? `<strong style="color:#C8A15B;">Telefoni:</strong> ${escape(a.phone)}<br/>` : ""}
          <strong style="color:#C8A15B;">Gjuha:</strong> ${escape(a.locale)}<br/>
          <strong style="color:#C8A15B;">Tema:</strong> ${escape(a.subject)}
        </div>
        <hr style="border:none;border-top:1px solid rgba(200,161,91,0.3);margin:22px 0;"/>
        <div style="font-size:15px;line-height:1.8;white-space:pre-wrap;color:rgba(236,230,213,0.92);">${messageHtml}</div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

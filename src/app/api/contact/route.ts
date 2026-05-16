import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import { checkRateLimit } from '@/lib/rateLimit';
import { getRedis } from '@/lib/redis';
import { ContactMessage } from '@/types/contact';

const contactSchema = z.object({
  name:    z.string().min(2).max(100),
  email:   z.string().email().max(200),
  subject: z.string().min(5).max(200),
  message: z.string().min(10).max(2000),
  website: z.string().optional(),
});

const sanitize = (s: string) => s.replace(/<[^>]*>/g, '').trim();

export async function POST(request: NextRequest) {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const ip = forwardedFor?.split(',')[0]?.trim() || 'unknown';

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { name, email, subject, message, website } = parsed.data;

  if (website?.trim()) {
    return NextResponse.json({ message: 'Message received.' }, { status: 200 });
  }

  if (!(await checkRateLimit(ip))) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait before trying again.' },
      { status: 429 }
    );
  }

  // Dev fallback: log when API key is not set
  if (!process.env.RESEND_API_KEY) {
    console.info('[Contact] Dev mode — no RESEND_API_KEY set:', { name, email, subject });
    return NextResponse.json({ message: 'Message received (dev mode).' }, { status: 200 });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from:    process.env.CONTACT_FROM_EMAIL    ?? 'noreply@koenvorsters.dev',
      to:      process.env.CONTACT_RECIPIENT_EMAIL ?? 'koen@vorsters.dev',
      subject: `[Portfolio] ${sanitize(subject)}`,
      replyTo: email,
      html: `
        <h2 style="font-family:sans-serif;color:#1F2937">
          Nieuw bericht van ${sanitize(name)}
        </h2>
        <table style="font-family:sans-serif;font-size:14px;color:#374151;border-collapse:collapse">
          <tr><td style="padding:4px 12px 4px 0;font-weight:bold">Van:</td>
              <td>${sanitize(name)} &lt;${email}&gt;</td></tr>
          <tr><td style="padding:4px 12px 4px 0;font-weight:bold">Onderwerp:</td>
              <td>${sanitize(subject)}</td></tr>
        </table>
        <hr style="border:none;border-top:1px solid #E5E7EB;margin:16px 0" />
        <p style="font-family:sans-serif;font-size:14px;color:#374151;line-height:1.6;white-space:pre-wrap">${sanitize(message)}</p>
      `,
    });

    const redis = getRedis();
    if (redis) {
      const msg: ContactMessage = {
        id: crypto.randomUUID(),
        name,
        email,
        subject: subject ?? '',
        message,
        receivedAt: new Date().toISOString(),
        read: false,
      };
      await redis.lpush('contact:messages', JSON.stringify(msg));
    }

    return NextResponse.json({ message: 'Message sent successfully.' }, { status: 200 });
  } catch (error) {
    console.error('[Contact API] Resend error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}

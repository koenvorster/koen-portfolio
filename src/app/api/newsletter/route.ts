import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

const schema = z.object({
  email: z.string().email(),
  firstName: z.string().max(100).optional(),
  hcaptchaToken: z.string().min(1),
});

// Verify hCaptcha token with their API
async function verifyHCaptcha(token: string): Promise<boolean> {
  const secret = process.env.HCAPTCHA_SECRET_KEY;
  if (!secret) {
    console.warn('[Newsletter] HCAPTCHA_SECRET_KEY not set; skipping verification');
    return true; // Dev fallback
  }

  try {
    const response = await fetch('https://hcaptcha.com/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `response=${encodeURIComponent(token)}&secret=${encodeURIComponent(secret)}`,
    });

    const data = await response.json();
    return data.success === true;
  } catch (err) {
    console.error('[Newsletter] hCaptcha verification error:', err);
    return false;
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Ongeldig JSON-formaat' }, { status: 400 });
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: 'Ongeldig e-mailadres of CAPTCHA ontbreekt' }, { status: 400 });
  }

  const { email, firstName, hcaptchaToken } = result.data;

  // Verify hCaptcha token
  const captchaValid = await verifyHCaptcha(hcaptchaToken);
  if (!captchaValid) {
    return NextResponse.json({ error: 'CAPTCHA-verificatie mislukt. Probeer opnieuw.' }, { status: 403 });
  }

  if (!process.env.RESEND_API_KEY || !process.env.RESEND_AUDIENCE_ID) {
    // Dev fallback
    console.log('[Newsletter DEV] Subscribe:', email);
    return NextResponse.json({ ok: true, message: 'Ingeschreven (dev mode)' });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.contacts.create({
      email,
      firstName: firstName ?? '',
      audienceId: process.env.RESEND_AUDIENCE_ID,
      unsubscribed: false,
    });
    return NextResponse.json({ ok: true, message: 'Bedankt voor je inschrijving!' });
  } catch (err) {
    console.error('[Newsletter] Resend error:', err);
    return NextResponse.json({ error: 'Inschrijven mislukt. Probeer later opnieuw.' }, { status: 500 });
  }
}

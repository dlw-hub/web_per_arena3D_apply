import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = new Map<string, { count: number; expiresAt: number }>();

function allowSubmission(request: Request) {
  const now = Date.now();
  const client = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || request.headers.get('x-real-ip') || 'local';

  for (const [key, entry] of attempts) {
    if (entry.expiresAt <= now) attempts.delete(key);
  }

  const existing = attempts.get(client);
  if (!existing) {
    if (attempts.size >= 2048) return false;
    attempts.set(client, { count: 1, expiresAt: now + WINDOW_MS });
    return true;
  }
  if (existing.count >= MAX_ATTEMPTS) return false;
  existing.count += 1;
  return true;
}

function field(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function failure(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return failure('Please submit your message using the contact form.', 415);
  }

  if (Number(request.headers.get('content-length') || 0) > 32_000) {
    return failure('Your message is too long. Please shorten it and try again.', 413);
  }

  let data: Record<string, unknown>;
  try {
    const body = await request.text();
    if (body.length > 32_000) return failure('Your message is too long. Please shorten it and try again.', 413);
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid body');
    data = parsed as Record<string, unknown>;
  } catch {
    return failure('Please check your form details and try again.', 400);
  }

  const name = field(data.name);
  const email = field(data.email);
  const service = field(data.service);
  const message = field(data.message);

  if (field(data.website)) return failure('Unable to submit this form.', 400);
  if (!name || name.length > 100 || /[\r\n]/.test(name)) return failure('Please enter a valid name.', 400);
  if (email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return failure('Please enter a valid email address.', 400);
  if (!service || service.length > 100 || /[\r\n]/.test(service)) return failure('Please select an area of interest.', 400);
  if (!message || message.length > 5000) return failure('Please enter a message of up to 5,000 characters.', 400);

  const recipient = process.env.CONTACT_TO_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const smtpUser = process.env.CONTACT_SMTP_USER || process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const smtpPassword = process.env.CONTACT_SMTP_PASSWORD;

  if (!recipient || !smtpUser || !smtpPassword) {
    return failure('Email delivery is being configured. Please use the contact email for now.', 503);
  }
  if (!allowSubmission(request)) {
    return failure('Too many recent messages. Please try again in a few minutes.', 429);
  }

  const port = Number(process.env.CONTACT_SMTP_PORT || 465);
  const secure = process.env.CONTACT_SMTP_SECURE ? process.env.CONTACT_SMTP_SECURE === 'true' : port === 465;
  const transport = nodemailer.createTransport({
    host: process.env.CONTACT_SMTP_HOST || 'smtp.gmail.com',
    port,
    secure,
    requireTLS: !secure && port === 587,
    auth: { user: smtpUser, pass: smtpPassword },
    connectionTimeout: 12_000,
    greetingTimeout: 12_000,
    socketTimeout: 25_000,
  });

  try {
    const result = await transport.sendMail({
      from: { name: 'Darren’s Portfolio', address: smtpUser },
      to: recipient,
      replyTo: { name, address: email },
      subject: 'New portfolio inquiry',
      text: `Hello Darren,\n\nYou have a new inquiry from your portfolio website.\n\nName: ${name}\nEmail: ${email}\nInterested in: ${service}\n\nMessage:\n${message}`,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (result.accepted.length === 0) throw new Error('No recipient accepted');
    return Response.json({ message: 'Your message has been sent. Thank you for reaching out!' });
  } catch (error) {
    const code = error && typeof error === 'object' && 'code' in error ? error.code : 'DELIVERY_ERROR';
    console.error('Contact email delivery failed:', code);
    return failure('Your message could not be sent right now. Please try again or contact me by email.', 502);
  } finally {
    transport.close();
  }
}

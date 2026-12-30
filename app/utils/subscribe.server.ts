import { json } from 'remix';
import type { ActionFunction } from 'remix';
import nodemailer from 'nodemailer';
import { isHuman, overLimit, visitorIp } from './spam.server';

// Every form on the site is sent as an email. SMTP_PASS is a secret on Fly.
const TO = process.env.FORMS_TO || 'hello@padelafrica.africa';
const USER = process.env.SMTP_USER || 'hello@padelafrica.africa';
const ERROR_MESSAGE = `Sorry, something went wrong. Please email ${TO} instead.`;

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.simply.com',
  port: Number(process.env.SMTP_PORT || 587),
  requireTLS: process.env.SMTP_INSECURE_TEST !== '1',
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
  auth: { user: USER, pass: process.env.SMTP_PASS || '' },
});

const text = (formData: FormData, key: string) =>
  String(formData.get(key) || '')
    .trim()
    .slice(0, 5000);

const LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  company: 'Company',
  phone: 'Phone',
  event: 'Event',
  vote: 'Vote',
  message: 'Message',
};

// Shared by every form on the site. `form` says which form was submitted, so
// a page with two forms only shows the result on the right one.
export const subscribeAction: ActionFunction = async ({ request }) => {
  const formData = await request.formData();
  const form = text(formData, 'form') || 'main';
  const email = text(formData, 'email');

  // Hidden field that people never see. Only spam bots fill it in.
  if (text(formData, 'website')) return json({ form, subscription: true });

  if (email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return json({
      form,
      error: true,
      message: 'Please enter a valid email address.',
    });
  }

  const ip = visitorIp(request);
  if (!(await isHuman(text(formData, 'cf-turnstile-response'), ip))) {
    return json({
      form,
      error: true,
      message: `We couldn't confirm you're not a robot. Please try again, or email ${TO}.`,
    });
  }
  if (overLimit(ip)) {
    return json({
      form,
      error: true,
      message: `Too many messages just now. Please email ${TO} instead.`,
    });
  }

  const page = new URL(request.url).pathname;
  const subject =
    form === 'newsletter'
      ? 'Newsletter sign-up'
      : text(formData, 'message')
      ? 'Contact message'
      : page === '/join-us'
      ? 'Join Us request'
      : page === '/invest'
      ? 'Prospectus request'
      : page.startsWith('/more-than-sport')
      ? 'Vote'
      : 'Mailing list sign-up';

  const lines = Object.keys(LABELS)
    .filter((key) => text(formData, key))
    .map((key) => `${LABELS[key]}: ${text(formData, key)}`);

  try {
    if (!process.env.SMTP_PASS) throw new Error('SMTP_PASS is not set');
    await transport.sendMail({
      from: { name: 'Padel Africa website', address: USER },
      to: TO,
      replyTo: email,
      subject: `${subject} from the website`,
      text: `${lines.join('\n')}\n\nSent from ${page} on padelafrica.africa`,
    });
    return json({ form, subscription: true });
  } catch (error) {
    console.error('Form email failed:', (error as Error).message);
    return json({ form, error: true, message: ERROR_MESSAGE });
  }
};

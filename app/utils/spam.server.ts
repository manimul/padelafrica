const HOUR = 60 * 60 * 1000;
const PER_VISITOR = 5;
const PER_SITE = 60; // stays well below Simply.com's sending limits

let sent: { ip: string; at: number }[] = [];

export const visitorIp = (request: Request) =>
  request.headers.get('Fly-Client-IP') || 'unknown';

export function overLimit(ip: string) {
  const now = Date.now();
  sent = sent.filter((s) => now - s.at < HOUR);
  if (
    sent.length >= PER_SITE ||
    sent.filter((s) => s.ip === ip).length >= PER_VISITOR
  )
    return true;
  sent.push({ ip, at: now });
  return false;
}

// Asks Cloudflare whether the visitor passed the check. Anything unclear is a no.
export async function isHuman(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error('TURNSTILE_SECRET_KEY is not set, form refused');
    return false;
  }
  if (!token) return false;
  try {
    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret,
          response: token,
          ...(ip === 'unknown' ? {} : { remoteip: ip }),
        }),
      }
    );
    return (await res.json()).success === true;
  } catch (error) {
    console.error('Turnstile check failed:', (error as Error).message);
    return false;
  }
}

import { json } from 'remix';
import type { ActionFunction } from 'remix';

const API_KEY = process.env.CONVERTKIT_KEY || 'lGf6kOnFOOC-YOikZD_YPw';
const FORM_ID = '3022054';
const ERROR_MESSAGE = 'Sorry, something went wrong. Please try again.';

const text = (formData: FormData, key: string) =>
  String(formData.get(key) || '').trim();

// Shared by every form on the site. `form` says which form was submitted, so
// a page with two forms only shows the result on the right one.
export const subscribeAction: ActionFunction = async ({ request }) => {
  const formData = await request.formData();
  const form = text(formData, 'form') || 'main';
  const email = text(formData, 'email');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({
      form,
      error: true,
      message: 'Please enter a valid email address.',
    });
  }

  const fields: Record<string, string> = {};
  for (const key of ['company', 'event', 'message']) {
    const value = text(formData, key);
    if (value) fields[key] = value;
  }
  // ConvertKit has no phone field, so keep the number in the message field.
  const phone = text(formData, 'phone');
  if (phone) {
    fields.message = [fields.message, `Phone: ${phone}`]
      .filter(Boolean)
      .join('\n');
  }

  try {
    const res = await fetch(
      `https://api.convertkit.com/v3/forms/${FORM_ID}/subscribe`,
      {
        method: 'post',
        body: JSON.stringify({
          email,
          first_name: text(formData, 'name') || undefined,
          fields,
          api_key: API_KEY,
        }),
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
    const result = await res.json();
    if (!res.ok || !result.subscription) throw new Error(result.message);
    return json({ form, subscription: true });
  } catch (error) {
    console.error('Subscribe failed:', error);
    return json({ form, error: true, message: ERROR_MESSAGE });
  }
};

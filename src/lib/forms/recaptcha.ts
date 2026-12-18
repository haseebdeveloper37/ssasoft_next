/**
 * Google reCAPTCHA v3 in the browser (functions touch `window`, so call them only from event handlers). Invisible: no puzzle, Google scores each submission 0.0 (bot) – 1.0 (human)
 * and the server decides what to do with the score (see src/lib/recaptcha.ts).
 *
 * Turned on by NEXT_PUBLIC_RECAPTCHA_SITE_KEY. Without it every function here is a no-op and forms send no token.
 * The script is loaded on first interaction with a form, not on every page view.
 */

export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";
export const recaptchaEnabled = RECAPTCHA_SITE_KEY !== "";

/** Names for each form, checked again on the server so a token from one form can't be replayed on another. */
export type RecaptchaAction = "contact" | "newsletter" | "apply" | "login";

type Grecaptcha = { ready(cb: () => void): void; execute(siteKey: string, opts: { action: string }): Promise<string> };
declare global {
  interface Window { grecaptcha?: Grecaptcha }
}

let loading: Promise<Grecaptcha> | null = null;

function load(): Promise<Grecaptcha> {
  if (loading) return loading;
  loading = new Promise<Grecaptcha>((resolve, reject) => {
    const done = () => window.grecaptcha!.ready(() => resolve(window.grecaptcha!));
    if (window.grecaptcha) return done();
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_SITE_KEY)}`;
    script.async = true;
    script.onload = done;
    script.onerror = () => {
      loading = null; // allow a retry on the next submit
      reject(new Error("reCAPTCHA script failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/** Starts loading the script early (call on the form's first focus) so submitting isn't delayed. */
export function preloadRecaptcha() {
  if (recaptchaEnabled) load().catch(() => {});
}

/**
 * A fresh token for this submission ("" when reCAPTCHA is off or Google can't be reached).
 * Tokens expire after 2 minutes, so get one right before sending, never on page load.
 */
export async function getRecaptchaToken(action: RecaptchaAction): Promise<string> {
  if (!recaptchaEnabled) return "";
  try {
    const g = await load();
    return await g.execute(RECAPTCHA_SITE_KEY, { action });
  } catch (err) {
    console.warn("[recaptcha]", err);
    return "";
  }
}

import { recaptchaEnabled } from "@/lib/forms/recaptcha";

/**
 * Google allows hiding the floating reCAPTCHA badge (it would cover the back-to-top button) only if each
 * protected form shows this text instead. Renders nothing while reCAPTCHA is off.
 */
export default function RecaptchaNotice({ className = "" }: { className?: string }) {
  if (!recaptchaEnabled) return null;
  return (
    <p className={`recaptcha-notice ${className}`.trim()}>
      This site is protected by reCAPTCHA and the Google{" "}
      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and{" "}
      <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a> apply.
    </p>
  );
}

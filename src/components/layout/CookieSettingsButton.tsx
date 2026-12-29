"use client";

/** Reopens the CookieYes consent banner. Does nothing when CookieYes is not loaded (see layout.tsx). */
export default function CookieSettingsButton({ className, children = "Cookie Settings" }: { className?: string; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => (window as Window & { revisitCkyConsent?: () => void }).revisitCkyConsent?.()}
    >
      {children}
    </button>
  );
}

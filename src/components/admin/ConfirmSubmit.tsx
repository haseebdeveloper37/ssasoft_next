"use client";

/** A submit button that asks for confirmation before its form is sent. */
export default function ConfirmSubmit({ message, children, className = "adm-link-danger" }: { message: string; children: React.ReactNode; className?: string }) {
  return (
    <button className={className} onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}

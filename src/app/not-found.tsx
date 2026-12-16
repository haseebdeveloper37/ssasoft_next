import type { Metadata } from "next";
import Link from "next/link";

// Next.js already sends a 404 status and a noindex robots tag for this page.
export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for might have been moved or deleted.",
};

export default function NotFound() {
  return (
    <main className="nf">
      <h1 className="nf-code">
        404<span className="nf-sr"> – Page not found</span>
      </h1>
      <p className="nf-title">Oops! It Could Be You Or Us, There Is No Page Here.</p>
      <div className="nf-row">
        <p className="nf-text">It might have been moved or deleted.</p>
        <Link className="nf-btn" href="/">
          Back To Home
        </Link>
      </div>
    </main>
  );
}

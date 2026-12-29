import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import LegalToc, { type LegalSection } from "./LegalToc";
import "./legal.css";

type Props = {
  /** Page name in the breadcrumb. */
  label: string;
  /** Page heading; wrap words in a <span> to colour them blue. */
  heading: ReactNode;
  lead: string;
  lastUpdated: string;
  readingTime: string;
  highlights: { icon: LucideIcon; title: string; text: string }[];
  sections: LegalSection[];
  contactTitle: string;
  /** Optional second button in the contact box, next to Contact Us. */
  contactAction?: ReactNode;
  children: ReactNode;
};

/** Shared layout of the Privacy Policy and Terms of Service pages. */
export default function LegalPage({ label, heading, lead, lastUpdated, readingTime, highlights, sections, contactTitle, contactAction, children }: Props) {
  return (
    <main className="legal-page">
      <PageBreadcrumb label={label} />

      <section className="legal-intro">
        <div className="legal-container">
          <h1>{heading}</h1>
          <p className="legal-lead">{lead}</p>
          <ul className="legal-chips">
            <li><b>Last updated:</b> {lastUpdated}</li>
            <li><b>Applies to:</b> ssasoft.com</li>
            <li><b>Reading time:</b> {readingTime}</li>
          </ul>
          <ul className="legal-glance">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="legal-glance-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.8} />
                </span>
                <b>{title}</b>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="legal-container legal-main">
        <LegalToc sections={sections} />
        <article className="legal-doc">
          {children}
          <section className="legal-contact">
            <div>
              <h2>{contactTitle}</h2>
              <p>
                Email <a href="mailto:contactus@ssasoft.com">contactus@ssasoft.com</a> or write to SSA Soft, 21800 Haggerty
                Road, Suite 111, Northville, MI 48167, USA.
              </p>
            </div>
            <div className="legal-btns">
              <Link className="legal-btn" href="/contact-us/">Contact Us</Link>
              {contactAction}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}

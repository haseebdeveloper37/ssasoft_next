"use client";

import Link from "next/link";
import { useContactForm } from "@/lib/forms/useContactForm";
import FieldError from "@/lib/forms/FieldError";
import { MESSAGE_MAX, NAME_MAX, PHONE_MAX } from "@/lib/forms/contact";

const services = [
  "AI Development",
  "Custom Software Development",
  "Mobile App Development",
  "Web Development",
  "Ecommerce Development",
  "Digital Marketing",
];

function Arrow() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M0.997515 9.80531L0.000355244 8.80815L7.41513 1.38059H1.68786L1.70064 -8.91685e-05H9.79297V8.10502H8.3995L8.41229 2.37775L0.997515 9.80531Z" fill="currentColor" />
    </svg>
  );
}

/** Right arrow for the hero buttons, as on the live case studies page (the form's submit keeps the diagonal arrow). */
function RightArrow() {
  return (
    <svg className="csa-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Archive hero with the same free-consultation form as the home page (styles: .hv2-* in globals.css). */
export default function CaseStudiesHero() {
  const { status, notice, handleSubmit, onFocus, sending, errors, errorId, field } = useContactForm("case-studies", {
    invalidNotice: "One or more fields have an error. Please check and try again.",
  });

  return (
    <section className="hv2-hero csa-hero" aria-labelledby="csa-heading">
      <div className="hv2-container hv2-hero-grid">
        <div className="hv2-hero-copy">
          <p className="cs-eyebrow cs-eyebrow--light">Our Work</p>
          <h1 id="csa-heading">
            Case Studies: <span>Real Projects, Real Business Solutions</span>
          </h1>
          <p className="hv2-hero-text">
            Explore how SSA Soft helps organizations in healthcare, nonprofit, retail and e-commerce solve operational
            challenges with custom software, AI, mobile apps and web platforms.
          </p>
          <div className="hv2-hero-actions">
            <Link className="hv2-btn hv2-btn-primary" href="/services/">Explore Our Services <RightArrow /></Link>
            <Link className="hv2-btn hv2-btn-ghost" href="/about-us/">About SSA Soft <RightArrow /></Link>
          </div>
        </div>

        <div className="hv2-consult" id="cs-consultation">
          <h2>Get a free consultation</h2>
          <p className="hv2-consult-sub">Tell us about your project and our team will get back to you.</p>
          <form className="hv2-form hv2-form--summary" onSubmit={handleSubmit} onFocus={onFocus} aria-busy={sending} noValidate>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form-hp" />
            <label>
              Full name
              <input type="text" {...field("name")} placeholder="Your full name" autoComplete="name" maxLength={NAME_MAX} required />
              <FieldError id={errorId("name")} message={errors.name} />
            </label>
            <label>
              Business email
              <input type="email" {...field("email")} placeholder="you@company.com" autoComplete="email" maxLength={254} required />
              <FieldError id={errorId("email")} message={errors.email} />
            </label>
            <label>
              Phone
              <input type="tel" {...field("phone")} placeholder="+1 (555) 000-0000" autoComplete="tel" inputMode="tel" maxLength={PHONE_MAX} required />
              <FieldError id={errorId("phone")} message={errors.phone} />
            </label>
            <label>
              Service
              <select {...field("service")} defaultValue="" required>
                <option value="" disabled>Select a service</option>
                {services.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <FieldError id={errorId("service")} message={errors.service} />
            </label>
            <label className="hv2-form-full">
              Project details
              <input type="text" {...field("message")} placeholder="Tell us about your project" maxLength={MESSAGE_MAX} required />
              <FieldError id={errorId("message")} message={errors.message} />
            </label>
            <button type="submit" className="hv2-form-full hv2-submit" disabled={sending}>
              {sending ? "Sending…" : "Get a free consultation"} <Arrow />
            </button>
            <p className={`hv2-form-full hv2-form-notice form-notice--${status}`} role="status" aria-live="polite">{notice}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

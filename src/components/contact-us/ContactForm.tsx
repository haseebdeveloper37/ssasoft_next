"use client";

import { useContactForm } from "@/lib/forms/useContactForm";
import FieldError from "@/lib/forms/FieldError";
import { MESSAGE_MAX, NAME_MAX, PHONE_MAX } from "@/lib/forms/contact";
import SendArrow from "./SendArrow";
import RecaptchaNotice from "@/components/forms/RecaptchaNotice";

const services = [
  "Web Development",
  "Mobile App Development",
  "Custom Software",
  "UI/UX Design",
  "E-commerce",
  "AI & Automation",
  "Other",
];

export default function ContactForm() {
  const { status, notice, handleSubmit, onFocus, sending, errors, errorId, field } = useContactForm("contact-page");

  return (
    <form className="cu-form" onSubmit={handleSubmit} onFocus={onFocus} aria-label="Contact form" aria-busy={sending} noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form-hp" />
      <div className="cu-field">
        <label htmlFor="cu-name">Full name *</label>
        <input id="cu-name" type="text" {...field("name")} placeholder="Your name" autoComplete="name" maxLength={NAME_MAX} required />
        <FieldError id={errorId("name")} message={errors.name} />
      </div>
      <div className="cu-field">
        <label htmlFor="cu-email">Email address *</label>
        <input id="cu-email" type="email" {...field("email")} placeholder="you@company.com" autoComplete="email" maxLength={254} required />
        <FieldError id={errorId("email")} message={errors.email} />
      </div>
      <div className="cu-field">
        <label htmlFor="cu-phone">Phone number *</label>
        <input id="cu-phone" type="tel" {...field("phone")} placeholder="Your phone number" autoComplete="tel" inputMode="tel" maxLength={PHONE_MAX} required />
        <FieldError id={errorId("phone")} message={errors.phone} />
      </div>
      <div className="cu-field">
        <label htmlFor="cu-company">Company (optional)</label>
        <input id="cu-company" type="text" name="company" placeholder="Company name" autoComplete="organization" maxLength={400} />
      </div>
      <div className="cu-field cu-full">
        <label htmlFor="cu-service">Service interested *</label>
        <select id="cu-service" {...field("service")} defaultValue="" required>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <FieldError id={errorId("service")} message={errors.service} />
      </div>
      <div className="cu-field cu-full">
        <label htmlFor="cu-message">Project goals and requirements *</label>
        <textarea id="cu-message" {...field("message")} rows={4} maxLength={MESSAGE_MAX} placeholder="Tell us about your goals, timeline, and what you need…" required />
        <FieldError id={errorId("message")} message={errors.message} />
      </div>
      <p className="cu-note cu-full">Please don&rsquo;t include sensitive or confidential information.</p>
      <button type="submit" className="cu-btn cu-btn--blue cu-full cu-submit" disabled={sending}>
        {sending ? "Sending…" : "Send message"} <SendArrow />
      </button>
      <p className={`cu-form-notice cu-full form-notice--${status}`} role="status" aria-live="polite">
        {notice}
      </p>
      <RecaptchaNotice className="cu-full" />
    </form>
  );
}

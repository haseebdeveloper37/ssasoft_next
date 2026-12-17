"use client";

import Image from "next/image";
import { useContactForm } from "@/lib/forms/useContactForm";
import RecaptchaNotice from "@/components/forms/RecaptchaNotice";

export default function ContactSection() {
  const { status, notice: formNotice, handleSubmit, onFocus, sending } = useContactForm("home-v1-contact");

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="contact-container">
        <div className="contact-intro">
          <h2 id="contact-heading">Get In Touch</h2>
          <p>
            We are prepared to assist you. We will get in touch with you during
            regular business hours once you submit the form.
          </p>
          <address className="contact-address">
            <span className="contact-address-icon" aria-hidden="true">
              <svg
                className="fas fa-map-marker-alt"
                viewBox="0 0 384 512"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67a24 24 0 0 1-39.464 0zM192 272a80 80 0 1 0 0-160 80 80 0 0 0 0 160z"
                />
              </svg>
            </span>
            <span>
              21800 Haggerty Road, Suite 111
              <br />
              Northville, MI 48167
            </span>
          </address>
        </div>

        <div className="contact-form-area">
          <div className="contact-form-backdrop" aria-hidden="true" />
          <Image
            className="contact-plant"
            src="/images/contact-plant.png"
            alt=""
            width={174}
            height={200}
            aria-hidden="true"
          />
          <div className="contact-form-card">
            <h3>Let&apos;s Talk About The Optimal Innovative Approach!</h3>
            <form className="contact-form" onSubmit={handleSubmit} onFocus={onFocus} aria-busy={sending}>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form-hp" />
              <input
                type="text"
                name="name"
                placeholder="Enter Your Name*"
                aria-label="Your name"
                minLength={5}
                maxLength={35}
                autoComplete="name"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email*"
                aria-label="Your email"
                minLength={5}
                maxLength={30}
                autoComplete="email"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Enter Phone Number*"
                aria-label="Your phone number"
                minLength={5}
                maxLength={15}
                autoComplete="tel"
                required
              />
              <select name="service" aria-label="Choose a service" required defaultValue="">
                <option value="" disabled>
                  Choose Services
                </option>
                <option value="AI Solutions">AI Solutions</option>
                <option value="Web Development">Web Development</option>
                <option value="App Development">App Development</option>
                <option value="IT Consultancy">IT Consultancy</option>
                <option value="SAAS Services">SAAS Services</option>
                <option value="SEO">SEO</option>
                <option value="Digital Marketing">Digital Marketing</option>
              </select>
              <textarea
                name="message"
                placeholder="Your Message*"
                aria-label="Your message"
                minLength={5}
                maxLength={150}
                rows={5}
                required
              />
              <button type="submit" disabled={sending}>{sending ? "Sending…" : "Send Message"}</button>
              <p className={`contact-form-notice form-notice--${status}`} role="status" aria-live="polite">
                {formNotice}
              </p>
              <RecaptchaNotice />
            </form>
          </div>

          <Image
            className="contact-person"
            src="/images/contact-person.png"
            alt=""
            width={289}
            height={418}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}

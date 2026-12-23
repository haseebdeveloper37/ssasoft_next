import ContactForm from "./ContactForm";
import SendArrow from "./SendArrow";
import { SHOW_WHATSAPP_AND_BOOKING } from "./flags";

const EMAIL = "contactus@ssasoft.com";
// TODO: set the WhatsApp link (e.g. "https://wa.me/1XXXXXXXXXX") — the WordPress page has no number yet.
const WHATSAPP_URL = "#";
// Scrolls to the booking section further down the page.
const CALL_URL = "#book-call";

export default function ContactMain() {
  return (
    <section className="cu-main" aria-labelledby="cu-heading">
      <div className="cu-container">
        <h1 id="cu-heading" className="cu-title">
          Contact <span>SSA Soft</span>
        </h1>
        <p className="cu-intro">
          Great ideas start with a conversation. Share your goals, challenges, and requirements — let&rsquo;s find the
          right way forward.
        </p>

        <div className="cu-grid">
          <div className="cu-card cu-card--form" id="cu-form">
            <h2 className="cu-card-title">Tell us about your project</h2>
            <p className="cu-card-sub">A few details now. A more useful conversation next.</p>
            <ContactForm />
          </div>

          <aside className="cu-side" aria-label="Other ways to reach us">
            <div className="cu-card">
              <span className="cu-eyebrow">Get in touch</span>
              <h3 className="cu-side-title">Let&rsquo;s start a conversation.</h3>
              <div className="cu-mail-row">
                <a className="cu-mail" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
                <div className="cu-social">
                  <a href="https://www.linkedin.com/company/ssasoft" target="_blank" rel="noopener noreferrer" aria-label="SSA Soft on LinkedIn">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="2.5" stroke="currentColor" strokeWidth="2" />
                      <circle cx="7.9" cy="8" r="1.25" fill="currentColor" />
                      <path d="M7.9 11v6.2M11.8 17.2V11M11.8 13.4c0-1.4 1-2.5 2.5-2.5 1.6 0 2.4 1 2.4 2.7v3.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <a href="https://www.facebook.com/ssasoftllc" target="_blank" rel="noopener noreferrer" aria-label="SSA Soft on Facebook">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M14.2 21v-8h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.6 1.7-1.6h1.6V3.5c-.3 0-1.2-.1-2.2-.1-2.6 0-4.3 1.6-4.3 4.4v2H8.2V13H11v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {SHOW_WHATSAPP_AND_BOOKING && (<>
            <div className="cu-card">
              <svg className="cu-wa-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2.5a9.4 9.4 0 0 0-8 14.3L2.6 21.4l4.7-1.3A9.4 9.4 0 1 0 12 2.5Z" stroke="#6EAC54" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M9 7.8c-.3-.6-.6-.6-.9-.6h-.5c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.7-1.4-1.7-1.5-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5L9 7.8Z" fill="#6EAC54" />
              </svg>
              <h3 className="cu-side-title">Prefer WhatsApp?</h3>
              <p className="cu-side-text">Ask a quick question about scope, services, technology, or project fit.</p>
              <a className="cu-btn cu-btn--green" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Open WhatsApp <SendArrow />
              </a>
            </div>

            <div className="cu-card cu-card--call">
              <span className="cu-eyebrow">Prefer a conversation?</span>
              <h3 className="cu-side-title cu-side-title--lg">
                Book a free
                <br />
                30-minute call.
              </h3>
              <p className="cu-side-text">Talk through your idea, goals, and next steps with our team.</p>
              <a className="cu-btn cu-btn--blue" href={CALL_URL}>
                Request a free call <SendArrow />
              </a>
            </div>
            </>)}
          </aside>
        </div>
      </div>
    </section>
  );
}

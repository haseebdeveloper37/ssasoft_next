import Link from "next/link";

const arrow = (
  <svg viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M0.997515 9.80531L0.000355244 8.80815L7.41513 1.38059H1.68786L1.70064 -8.91685e-05H9.79297V8.10502H8.3995L8.41229 2.37775L0.997515 9.80531Z" fill="currentColor" />
  </svg>
);

export default function FinalCta() {
  return (
    <section className="hv2-cta" aria-labelledby="hv2-cta-heading">
      <div className="hv2-container hv2-cta-grid">
        <div className="hv2-cta-copy">
          <span className="hv2-kicker">Let&rsquo;s build what&rsquo;s next</span>
          <h2 id="hv2-cta-heading">
            Ready to Build, Modernize, <span className="keep-case">or</span> <br className="hv2-br-desktop" />
            Scale Your Digital Systems?
          </h2>
          <p>
            Whether you need a new software platform, AI-powered automation, a mobile app, cloud infrastructure,
            e-commerce development, digital marketing, or a dedicated technology team, SSA Soft can help you move from
            idea to execution.
          </p>
        </div>
        <div className="hv2-cta-actions">
          <Link className="hv2-cta-btn" href="/contact-us/">
            Start Your Project {arrow}
          </Link>
          <Link className="hv2-cta-btn hv2-cta-btn--alt" href="/about-us/">
            Learn More About SSA Soft {arrow}
          </Link>
        </div>
      </div>
    </section>
  );
}

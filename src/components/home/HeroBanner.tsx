import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="hero-banner" aria-labelledby="hero-heading">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source
          src="https://ssasoft.com/wp-content/uploads/2026/09/ssa-Banner.mp4"
          type="video/mp4"
        />
      </video>
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="hero-bullet" aria-hidden="true" />
          <span>Integrated IT solution provider</span>
        </div>
        <h1 id="hero-heading">
          Empowering Business
          <br />
          Through <span>Technology</span>
          <br />
          Rather Than Businesses
        </h1>
        <p className="hero-description">
          <span>
            A leading provider of software development and IT services, including
            digital marketing,
          </span>
          <span>
            mobile app development, information security and cloud-based solutions.
          </span>
        </p>
        <Link className="hero-cta" href="/get-a-quote/">
          <span>Reach out for a Custom Quote</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <Link className="hero-scroll" href="#sec-section" aria-label="Scroll to our expertise">
        <span className="hero-scroll-wheel">
          <span className="hero-scroll-dot" />
        </span>
        <span className="hero-scroll-label">Scroll</span>
      </Link>
    </section>
  );
}

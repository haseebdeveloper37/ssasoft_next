import Image from "next/image";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="ftr">
      <Image
        className="section-bg"
        src="/images/footer-background.jpg"
        alt=""
        fill
        sizes="100vw"
      />
      <div className="ftr-grid">
        <div className="ftr-company">
          <Image src="/images/white-logo.png" alt="SSA Soft" width={130} height={61} />
          <p className="ftr-about">
            SSA Soft is a renowned digital development company with its
            headquarters located in the United States. Expert design,
            development, and technological acceleration enable us to provide
            scalable, intelligent solutions.
          </p>
        </div>
        <div className="ftr-column">
          <h6>Quick Links</h6>
          <Link href="/about-us/">About Us</Link>
          <Link href="/contact-us/">Contact Us</Link>
          <Link href="/careers/">Careers</Link>
          <Link href="/case-studies/">Case Studies</Link>
          <Link href="/blog/">Blog</Link>
        </div>
        <div className="ftr-column">
          <h6>Services</h6>
          <Link href="/services/ai-development/">Ai Development</Link>
          <Link href="/services/custom-software-development/">
            Custom Software Development
          </Link>
          <Link href="/services/mobile-app-development/">
            Mobile App Development
          </Link>
          <Link href="/services/web-development/">Web Development Services</Link>
          <Link href="/services/ecommerce-development/">
            Ecommerce Development Services
          </Link>
          <Link href="/services/digital-marketing/">Digital Marketing Services</Link>
        </div>
        <div className="ftr-column ftr-contact">
          <h6>Contact Us</h6>
          <address>
            21800 Haggerty Road, Suite 111
            <br />
            Northville, MI 48167
          </address>
          <a className="ftr-email" href="mailto:contactus@ssasoft.com">
            contactus@ssasoft.com
          </a>
          <div className="ftr-social">
            <a
              href="https://www.linkedin.com/company/ssasoft"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg
                className="fab fa-linkedin"
                viewBox="0 0 448 512"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"
                />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/ssasoftllc"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg
                className="fab fa-facebook"
                viewBox="0 0 512 512"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="ftr-copy">
        <span>
          © {new Date().getFullYear()} <Link href="/">SSA Soft</Link>. All Rights
          Reserved.
        </span>
        <span className="ftr-legal">
          <Link href="/privacy-policy/">Privacy Policy</Link>
          <Link href="/terms-of-service/">Terms of Service</Link>
        </span>
      </div>
    </footer>
  );
}

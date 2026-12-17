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
                  d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 84.6 0 55.8S24.09 3.5 53.79 3.5c29.7 0 53.8 23.4 53.8 52.3s-24.1 52.3-53.8 52.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.25-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.05v40.8h1.3c12.4-23.5 42.7-48.2 87.9-48.2 94 0 111.4 61.9 111.4 142.3V448z"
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
                viewBox="0 0 320 512"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M279.14 288l14.22-92.66h-88.91V135.2c0-25.35 12.42-50.06 52.24-50.06H297V6.26S260.43 0 225.36 0C152.77 0 105.47 44 105.47 123.84v71.5H24.82V288h80.65v224h99.2V288z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="ftr-copy">
        © {new Date().getFullYear()} <Link href="/">SSA Soft</Link>. All Rights
        Reserved.
      </div>
    </footer>
  );
}

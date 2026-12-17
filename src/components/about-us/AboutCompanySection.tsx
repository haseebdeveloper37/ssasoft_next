import Image from "next/image";
import Link from "next/link";

export default function AboutCompanySection() {
  return (
    <section className="about-company" aria-labelledby="about-company-heading">
      <div className="about-company-container">
        <Image
          className="about-company-image"
          src="/images/about-company.png"
          alt="Illustration of a team working together on gears and a rising growth arrow"
          width={609}
          height={535}
          sizes="(max-width: 900px) 90vw, 40vw"
          priority
        />
        <div className="about-company-copy">
          <p className="about-company-kicker">- About Company</p>
          <h1 id="about-company-heading">
            Empowering Businesses Through <span>Technology</span>
          </h1>
          <p className="about-company-description">
            <Link href="/">SSA SOFT</Link> is a leading provider of IT consultancy and software
            development services, specializing in custom solutions, SaaS
            products, enterprise systems, digital transformation, AI-powered
            technologies and resource augmentation.
          </p>
        </div>
      </div>
    </section>
  );
}

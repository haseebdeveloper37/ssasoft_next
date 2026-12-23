import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceCards } from "@/lib/serviceCards";

export default function ServicesGrid() {
  return (
    <section className="services-list" aria-labelledby="services-list-heading">
      <div className="services-list-intro">
        <p className="services-list-kicker">Services we Provide</p>
        <h2 id="services-list-heading">
          <span className="gradient-text">Technology Services</span> Built
          Around Your Business Goals
        </h2>
      </div>

      <ul className="services-list-grid">
        {serviceCards.map((service) => (
          <li key={service.title} className="services-card">
            <Image
              className="services-card-image"
              src={`/media/services/${service.image}`}
              alt={service.alt}
              width={570}
              height={285}
              sizes="(max-width: 767px) 90vw, (max-width: 1024px) 45vw, (max-width: 1440px) 30vw, 270px"
            />
            <div className="services-card-body">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              {/* Services without their own page yet link to "#" so every card shows Learn More. */}
              <Link
                className="services-card-link"
                href={service.href ?? "#"}
                aria-label={`Learn more about ${service.title}`}
              >
                <span className="services-card-cta">
                  Learn More
                  <span className="services-card-arrow" aria-hidden="true">
                    <ArrowRight size={16} strokeWidth={2.5} />
                  </span>
                </span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

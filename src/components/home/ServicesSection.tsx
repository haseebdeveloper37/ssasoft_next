"use client";

import Image from "next/image";
import { useState } from "react";

const services = [
  {
    title: "AI / ML Solutions",
    heading: "Transforming Data Into Intelligent, Scalable, and Automated Experiences",
    description:
      "We build next-generation AI and Machine Learning solutions that transform how businesses operate, make decisions, and scale.",
    image: "/images/service-ai-ml.png",
    imageAlt: "AI and machine learning solutions illustration",
    imageWidth: 612,
    imageHeight: 408,
    points: [
      "From predictive intelligence & autonomous workflows to advanced computer vision, NLP & recommendation engines, our models are powered by leading-edge frameworks like TensorFlow, PyTorch & OpenAI.",
      "Whether it’s intelligent chatbots, forecasting systems, anomaly detection or fully automated processes, every solution is crafted to align with your industry’s future.",
      "Our AI pipelines are engineered for precision, real-time responsiveness and seamless integration across your applications, CRMs, ERPs and enterprise ecosystems, preparing your business for the next era of innovation.",
    ],
  },
  {
    title: "Mobile App Development",
    heading: "Developing Robust Applications from Innovative Ideas",
    description:
      "We provide premium mobile app development that is affordable and customised to your company’s requirements.",
    image: "/images/service-mobile-app.jpg",
    imageAlt: "Mobile application illustration",
    imageWidth: 615,
    imageHeight: 612,
    points: [
      "We build apps that don’t just function, but actively drive growth, engagement and revenue.",
      "We select the best stack for your objectives, whether they are cross-platform efficiency (Flutter, React Native) or performance-focused native development (Swift, Kotlin).",
      "Performance and user-friendly UI/UX are combined to make sure every tap results in value and retention.",
      "Our apps integrate seamlessly with your current digital ecosystem, including payment gateways, CRM systems and APIs.",
    ],
  },
  {
    title: "Software Development",
    heading: "Enterprise-Grade Solutions",
    description:
      "We create custom software solutions that complement your company’s objectives, workflow, and long-term aspirations; there is no one-size-fits-all approach here.",
    image: "/images/service-software.png",
    imageAlt: "Software development and enterprise solutions illustration",
    imageWidth: 691,
    imageHeight: 542,
    points: [
      "We create specialised software solutions that fit your business model, allowing you to improve productivity, streamline processes and lower operational friction.",
      "Our solutions are made to improve service delivery, response times and communication in order to build stronger relationships with your clients.",
      "We provide data-driven insights and real-time accessibility so you can act fast on opportunities and make wise choices.",
      "Our proficiency in desktop and web applications guarantees that each solution is reliable, user-friendly and compliant with current technological requirements.",
    ],
  },
  {
    title: "Resource Augmentation",
    heading: "Extend Your Team with Confidence",
    description:
      "We help you grow your team by adding qualified, pre-screened workers at the precise moment your company needs them.",
    image: "/images/service-resource-augmentation.png",
    imageAlt: "Resource augmentation illustration",
    imageWidth: 496,
    imageHeight: 480,
    points: [
      "Provide professionals with expertise in development, QA, design, DevOps and other areas to immediately expand your company’s skill set.",
      "With specialists accessible for both short-term and long-term commitments take advantage of flexible engagement models.",
      "Best suited for startups, agencies and businesses that need to cut down on hiring costs, scale rapidly and maintain agility in a fast-paced digital culture.",
    ],
  },
  {
    title: "Corporate branding",
    heading: "Digital Identity, Visibility & Growth",
    description:
      "We assist you in reaching the appropriate audience at the right time with focused digital marketing campaigns, optimising engagement and return on investment.",
    image: "/images/service-corporate-branding.png",
    imageAlt: "Corporate branding and digital marketing illustration",
    imageWidth: 556,
    imageHeight: 471,
    points: [
      "Through meticulous development of their visual identity and online presence we assist companies in standing out in a congested market.",
      "From brand strategy to logo design we make sure every component speaks to your target audience and embodies your company’s essential values.",
      "To increase visibility, encourage interaction and spread your message across all platforms we combine branding with SEO, digital marketing and social media.",
      "We provide branding solutions that have a long-lasting effect by using audience research, tailored messaging and creative execution.",
    ],
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % services.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + services.length) % services.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = services.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      document.getElementById(`service-tab-${nextIndex}`)?.focus();
    }
  }

  return (
    <section
      className="services-section"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="services-container">
        <header className="services-intro">
          <p className="services-kicker">- Our Services</p>
          <h2 id="services-heading">
            Services We <span>Provide</span>
          </h2>
        </header>

        <div className="services-tabs" role="tablist" aria-label="Our services">
          {services.map((service, index) => (
            <button
              className={`services-tab${activeIndex === index ? " is-active" : ""}`}
              id={`service-tab-${index}`}
              key={service.title}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-controls="service-panel"
              tabIndex={activeIndex === index ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {service.title}
            </button>
          ))}
        </div>

        <div
          className="services-panel"
          id="service-panel"
          role="tabpanel"
          aria-labelledby={`service-tab-${activeIndex}`}
          tabIndex={0}
        >
          <div className="services-art">
            <div className="services-art-glow" aria-hidden="true" />
            <Image
              className="services-art-image"
              src={activeService.image}
              alt={activeService.imageAlt}
              width={activeService.imageWidth}
              height={activeService.imageHeight}
              sizes="(max-width: 760px) 70vw, 360px"
            />
            <span className="services-art-label" aria-hidden="true">
              SSA SOFT
            </span>
          </div>

          <div className="services-copy">
            <h3>{activeService.heading}</h3>
            <p className="services-description">{activeService.description}</p>
            <ol className="services-points">
              {activeService.points.map((point, index) => (
                <li key={point}>
                  <span className="services-point-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{point}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

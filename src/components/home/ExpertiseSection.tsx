import Image from "next/image";

const expertiseItems = [
  {
    title: "AI & Machine Learning Solutions",
    description:
      "Leveraging leading AI platforms like OpenAI, Gemini, and Anthropic to deliver smart features such as chatbots, automation, recommendation engines, and advanced analytics.",
    image: "/images/artificial-intelligence-1.png",
    imageAlt: "AI microchip illustration",
    featured: true,
  },
  {
    title: "Enterprise Solutions",
    description:
      "Driving business growth by delivering smart IT strategies and tailored systems like ERPs, CRMs, and inventory solutions that optimize infrastructure and boost performance.",
    image: "/images/3n.png",
    imageAlt: "Lightbulb and technology gears illustration",
  },
  {
    title: "SaaS Product Development",
    description:
      "Helping clients build and launch Software as-a-Service products from concept to deployment across industries like finance, healthcare, and e-commerce.",
    image: "/images/6n.png",
    imageAlt: "Cloud application illustration",
  },
  {
    title: "Cloud Workplace Solutions",
    description:
      "Streamline your business with Cloud Workplace Solutions powered by Microsoft 365; unifying communication, collaboration, and workflows in a secure digital hub.",
    image: "/images/2n.png",
    imageAlt: "Connected cloud technology illustration",
  },
  {
    title: "Networking & Infrastructure Solutions",
    description:
      "Providing secure, scalable LAN/WAN, cloud, and wireless networks for reliable and high-performance business operations.",
    image: "/images/1n-removebg-preview.png",
    imageAlt: "Computer monitor illustration",
  },
  {
    title: "Digital Transformation Solutions",
    description:
      "Driving growth through innovative digital strategies, SEO, and marketing solutions powered by modern technologies.",
    image: "/images/5n.png",
    imageAlt: "Connected technology systems illustration",
  },
];

export default function ExpertiseSection() {
  return (
    <section
      className="expertise-section"
      id="sec-section"
      aria-labelledby="expertise-heading"
    >
      <Image
        className="expertise-decoration"
        src="/images/22.png"
        width={192}
        height={166}
        alt=""
        aria-hidden="true"
      />
      <div className="expertise-container">
        <div className="expertise-intro">
          <p className="expertise-kicker">- Our Expertise</p>
          <h2 id="expertise-heading">
            Transform Your Ideas <span>Into Vision</span>
          </h2>
          <p className="expertise-description">
            Let&apos;s work together to transform obstacles into opportunities: We build
            software that is scalable, secure, and user-friendly using state-of-the-art
            technology and tried-and-true techniques.
          </p>
        </div>
        <div className="expertise-grid">
          {expertiseItems.map((item) => (
            <article
              className={`expertise-card${item.featured ? " is-featured" : ""}`}
              key={item.title}
            >
              <Image
                className="expertise-icon"
                src={item.image}
                width={60}
                height={60}
                alt={item.imageAlt}
                loading="lazy"
              />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

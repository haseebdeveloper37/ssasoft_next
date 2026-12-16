import Image from "next/image";

const expertiseItems = [
  {
    title: "AI & Machine Learning Solutions",
    description:
      "Implementing smart features such as recommendation engines, chatbots, automation and more.",
    image: "/images/about-expertise-ai.png",
  },
  {
    title: "IT Consultancy",
    description:
      "Help organizations to enhance their digital infrastructure & boost performance by providing optimized IT solutions.",
    image: "/images/about-expertise-it.png",
  },
  {
    title: "Enterprise Solutions",
    description:
      "Developing business software, including ERPs, CRMs, inventory systems and HR systems.",
    image: "/images/about-expertise-enterprise.png",
  },
  {
    title: "SaaS Product Development",
    description:
      "Assisting clients in developing Software-as-a-Service products from conception to deployment.",
    image: "/images/about-expertise-saas.png",
  },
  {
    title: "Custom Software Development",
    description:
      "We build software solutions that allows you to improve productivity, streamline processes and lower operational friction.",
    image: "/images/about-expertise-custom.png",
  },
  {
    title: "Cooperate Branding",
    description:
      "To increase visibility across all platforms, we combine branding with SEO/ASO & digital marketing.",
    image: "/images/about-expertise-branding.png",
  },
];

export default function AboutExpertiseSection() {
  return (
    <section
      className="about-expertise"
      aria-labelledby="about-expertise-heading"
    >
      <Image
        className="section-bg"
        src="/images/about-expertise-background.png"
        alt=""
        fill
        sizes="100vw"
      />
      <div className="about-expertise-container">
        <p className="about-expertise-kicker">- What We Offer</p>
        <h2 id="about-expertise-heading">Our Expertise</h2>
        <div className="about-expertise-grid">
          {expertiseItems.map((item) => (
            <article className="about-expertise-item" key={item.title}>
              <Image
                className="about-expertise-icon"
                src={item.image}
                alt=""
                aria-hidden="true"
                width={128}
                height={128}
                sizes="60px"
              />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

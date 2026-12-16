import Image from "next/image";

const purposeCards = [
  {
    label: "OUR VISION",
    title: "Empowering Businesses Through Technology",
    image: "/images/about-vision.webp",
    width: 328,
    height: 205,
    description:
      "To become a trusted global technology partner that helps businesses transform ideas into scalable digital solutions, embrace innovation, and achieve sustainable growth through software, AI, and modern technology.",
  },
  {
    label: "OUR MISSION",
    title: "Delivering Scalable & Intelligent Solutions",
    image: "/images/about-mission.webp",
    width: 266,
    height: 269,
    description:
      "To design and deliver reliable, secure, and user-focused technology solutions that improve efficiency, streamline operations, reduce complexity, and help organizations grow with confidence.",
  },
  {
    label: "OUR GOALS",
    title: "Creating Long-Term Business Value",
    image: "/images/about-goals.png",
    width: 272,
    height: 272,
    description: [
      "Build secure and scalable digital solutions for long-term growth.",
      "Apply AI, automation, cloud, and modern engineering to real business challenges.",
      "Deliver measurable value through a client-focused and collaborative approach.",
      "Continuously improve our technology, processes, and delivery capabilities.",
    ],
  },
];

export default function AboutPurposeSection() {
  return (
    <section className="about-purpose" aria-labelledby="about-purpose-heading">
      <div className="about-purpose-container">
        <p className="about-purpose-kicker">- OUR PURPOSE</p>
        <h2 id="about-purpose-heading">
          Vision, Mission &amp; Goals <span>Technology</span>
        </h2>
        <p className="about-purpose-intro">
          Our direction is guided by innovation, client success, and a
          commitment to building reliable technology that creates long-term
          business value.
        </p>
        <div className="about-purpose-grid">
          {purposeCards.map((card) => (
            <article className="about-purpose-card" key={card.label}>
              <Image
                className="about-purpose-icon"
                src={card.image}
                alt=""
                width={card.width}
                height={card.height}
                sizes="64px"
              />
              <p className="about-purpose-label">{card.label}</p>
              <h3>{card.title}</h3>
              {Array.isArray(card.description) ? (
                <ul className="about-purpose-goals">
                  {card.description.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              ) : (
                <p className="about-purpose-description">{card.description}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

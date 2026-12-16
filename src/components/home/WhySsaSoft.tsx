import Image from "next/image";

const reasons = [
  {
    title: "Reliable & Scalable Solutions",
    description:
      "We architect and implement secure, robust technology solutions that empower growth, ensuring your systems scale effortlessly from startup to enterprise.",
  },
  {
    title: "Skilled & Dedicated Team",
    description:
      "Every project is delivered with technical excellence, creative solutions, and a strong dedication to client goals by our cohesive team of skilled developers, designers, and project managers.",
  },
  {
    title: "Agile Development Excellence",
    description:
      "Agile methods enable us to deliver adaptable software solutions faster. Our iterative process ensures continuous input, reduces risk, and yields rapid results that directly support your business objectives.",
  },
];

export default function WhySsaSoft() {
  return (
    <section className="why-section" aria-labelledby="why-heading">
      <div className="why-container">
        <header className="why-intro">
          <p className="why-kicker">- Why SSA Soft</p>
          <h2 id="why-heading">
            Crafting Quality Software, Accelerating{" "}
            <span>Your Vision</span>
          </h2>
          <p className="why-description">
            SSA Soft is dedicated to creating digital solutions that support the
            expansion and success of your business from conception to implementation
            and beyond.
          </p>
        </header>

        <div className="why-content">
          <ol className="why-list">
            {reasons.map((reason, index) => (
              <li className="why-item" key={reason.title}>
                <span className={`why-number why-number-${index + 1}`} aria-hidden="true">
                  {index + 1}
                </span>
                <div className="why-item-copy">
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <figure className="why-visual">
            <Image
              className="why-visual-shape"
              src="/images/why-ssa-shape.png"
              alt=""
              fill
              sizes="(max-width: 760px) 85vw, 420px"
              aria-hidden="true"
            />
            <Image
              className="why-visual-photo"
              src="/images/why-ssa-soft.png"
              alt="Mobile app and web software displayed on devices"
              width={517}
              height={517}
              sizes="(max-width: 760px) 85vw, 350px"
            />
            <span className="why-dot why-dot-blue" aria-hidden="true" />
            <span className="why-dot why-dot-coral" aria-hidden="true" />
          </figure>
        </div>
      </div>
    </section>
  );
}

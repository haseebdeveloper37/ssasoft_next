import Image from "next/image";

type Tone = "navy" | "orange" | "sky";

const steps: { title: string; text: string; image: string; width: number; height: number; tone: Tone }[] = [
  {
    title: "Strategy & Planning",
    text: "Our experts create a customized roadmap, ensuring a clear vision for your digital transformation.",
    image: "/images/about-process-01.png",
    width: 236,
    height: 209,
    tone: "navy",
  },
  {
    title: "Design & Development",
    text: "We craft user-friendly websites, mobile apps and IT solutions with cutting-edge technology.",
    image: "/images/about-process-02.png",
    width: 277,
    height: 245,
    tone: "orange",
  },
  {
    title: "Quality Assurance & Testing",
    text: "Every project undergoes rigorous testing and optimization to ensure peak performance and security.",
    image: "/images/about-process-03.png",
    width: 249,
    height: 223,
    tone: "sky",
  },
  {
    title: "Deployment & Launch",
    text: "Once approved, we seamlessly deploy your solution, ensuring a smooth transition.",
    image: "/images/about-process-04.png",
    width: 259,
    height: 207,
    tone: "navy",
  },
  {
    title: "Ongoing Support & Optimization",
    text: "Our work doesn’t stop at launch, we provide maintenance, updates and continuous improvements to help you stay ahead.",
    image: "/images/about-process-05.png",
    width: 271,
    height: 234,
    tone: "orange",
  },
];

export default function AboutProcessSection() {
  return (
    <section className="about-process" aria-labelledby="about-process-heading">
      <div className="about-process-container">
        <p className="about-process-kicker">- Our Process</p>
        <h2 id="about-process-heading">
          Agile Development <span>Excellence</span>
        </h2>

        <ol className="about-process-timeline">
          {steps.map((step, i) => {
            const number = String(i + 1).padStart(2, "0");
            // Odd steps: picture left, card right. Even steps: card left, picture right.
            const side = i % 2 === 0 ? "right" : "left";
            return (
              <li key={step.title} className={`about-process-step is-${side} tone-${step.tone}`}>
                <div className="about-process-pic">
                  <Image src={step.image} alt={`${step.title} illustration`} width={step.width} height={step.height} />
                </div>
                <div className="about-process-card">
                  <span className="about-process-dot" aria-hidden="true" />
                  <span className="about-process-num" aria-hidden="true">
                    {number}
                  </span>
                  <div>
                    <h3>
                      <span className="hv2-sr-only">Step {number}: </span>
                      {step.title}
                    </h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

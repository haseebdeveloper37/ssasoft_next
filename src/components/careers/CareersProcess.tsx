import Image from "next/image";

const steps = [
  { title: "Submit Application", image: "/images/careers-step-application.jpg" },
  { title: "Expert Evaluation", image: "/images/careers-step-evaluation.jpg" },
  { title: "Personal Interview", image: "/images/careers-step-interview.jpg" },
  { title: "Seamless Onboarding", image: "/images/careers-step-onboarding.jpg" },
];

export default function CareersProcess() {
  return (
    <section className="careers-process" aria-labelledby="careers-process-heading">
      <div className="careers-container">
        <h1 id="careers-process-heading">
          Your Path To Joining <span>SSA Soft</span>
        </h1>
        <ol className="careers-steps">
          {steps.map((step) => (
            <li key={step.title} className="careers-step">
              <div className="careers-step-pic">
                <Image src={step.image} alt={`${step.title} step of the SSA Soft hiring process`} fill sizes="200px" />
              </div>
              <h2>{step.title}</h2>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

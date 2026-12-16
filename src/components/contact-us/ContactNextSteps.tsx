const steps = [
  { title: "We get to know your goals", text: "We review your enquiry to understand your idea and the challenge you want to solve." },
  { title: "We talk through the possibilities", text: "Together, we explore your priorities, requirements, and the right approach." },
  { title: "We plan the way forward", text: "We align on scope and next steps, so you can move ahead with clarity." },
];

export default function ContactNextSteps() {
  return (
    <section className="cu-next" id="what-happens-next" aria-labelledby="cu-next-heading">
      <div className="cu-container">
        <h2 id="cu-next-heading" className="cu-section-title">
          What happens next?
        </h2>
        <p className="cu-next-sub">A simple path from first hello to the right solution.</p>

        <ol className="cu-next-steps">
          {steps.map((s, i) => (
            <li key={s.title} className="cu-next-step">
              <span className="cu-next-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

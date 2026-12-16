const items = [
  {
    q: "What should I include in my message?",
    a: "Share the problem you’re solving, who it’s for, and any timeline or requirements you already have. An early-stage idea is welcome, too.",
  },
  {
    q: "Not sure which service is right for you?",
    a: "Tell us what you want to achieve in the project details. We can explore the right direction together, even if you’re still weighing your options.",
  },
];

export default function ContactClarity() {
  return (
    <section className="cu-clarity" id="clarity" aria-labelledby="cu-clarity-heading">
      <div className="cu-container cu-clarity-grid">
        <div>
          <h2 id="cu-clarity-heading" className="cu-section-title">
            A little clarity before you say hello.
          </h2>
          <p className="cu-clarity-lead">
            Not sure where to start?
            <br />
            You don&rsquo;t need a perfect brief.
          </p>
        </div>
        <div className="cu-clarity-list">
          {items.map((it) => (
            <div key={it.q} className="cu-clarity-item">
              <h3>{it.q}</h3>
              <p>{it.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

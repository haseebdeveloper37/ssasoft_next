const steps = [
  { title: "Discover", text: "We understand your business goals, users, technical requirements, current systems, and project challenges." },
  { title: "Plan", text: "We define the scope, architecture, technology stack, timeline, roadmap, and delivery approach." },
  { title: "Design", text: "We create user-focused interfaces, workflows, wireframes, and digital experiences." },
  { title: "Develop", text: "We build scalable software, applications, websites, automation systems, cloud infrastructure, and integrations." },
  { title: "Test", text: "We review functionality, performance, usability, quality, and security before launch." },
  { title: "Launch & Support", text: "We deploy your solution, monitor performance, support improvements, and help your technology grow with your business." },
];

export default function ProcessV2() {
  return (
    <section className="hv2-process" aria-labelledby="hv2-process-heading">
      <div className="hv2-container">
        <div className="hv2-process-head">
          <div>
            <span className="hv2-kicker">Our process</span>
            <h2 id="hv2-process-heading">
              From Strategy to Launch, <br className="hv2-br-desktop" />
              We Keep the Process Clear
            </h2>
          </div>
          <span className="hv2-process-pill">6 stages&nbsp; /&nbsp; one connected journey</span>
        </div>

        <ol className="hv2-process-steps">
          {steps.map((s, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={s.title} className={"hv2-step" + (last ? " is-final" : "")}>
                <div className="hv2-step-top" aria-hidden="true">
                  <span className="hv2-step-num">{String(i + 1).padStart(2, "0")}</span>
                  {!last && (
                    <span className="hv2-step-connector">
                      <svg viewBox="0 0 14 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 6h12M8 1l5 5-5 5" />
                      </svg>
                    </span>
                  )}
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

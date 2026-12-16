import Link from "next/link";

const reasons: { strong: string; rest: string }[] = [
  { strong: "One technology partner", rest: " for AI, software, web, mobile, cloud, and digital growth" },
  { strong: "Custom solutions", rest: " built around real business requirements" },
  { strong: "Flexible technical teams", rest: " for short-term and long-term needs" },
  { strong: "Scalable development practices", rest: "" },
  { strong: "Clear communication", rest: " from planning to launch" },
  { strong: "Support across strategy,", rest: " design, development, deployment, and optimization" },
  { strong: "Digital solutions", rest: " that improve operations, customer experience, and business performance" },
];

const arrow = (
  <svg viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M0.997515 9.80531L0.000355244 8.80815L7.41513 1.38059H1.68786L1.70064 -8.91685e-05H9.79297V8.10502H8.3995L8.41229 2.37775L0.997515 9.80531Z" fill="currentColor" />
  </svg>
);

export default function WhyChooseV2() {
  return (
    <section className="hv2-why" aria-labelledby="hv2-why-heading">
      <div className="hv2-container hv2-why-grid">
        <div className="hv2-why-copy">
          <span className="hv2-kicker">Why SSA Soft</span>
          <h2 id="hv2-why-heading">
            Why Businesses <br className="hv2-br-desktop" />
            Choose SSA Soft
          </h2>
          <p>
            SSA Soft combines technical execution with business-focused thinking. Instead of building isolated digital
            assets, the team helps businesses create connected systems that support growth, automation, and long-term
            scalability.
          </p>
          <Link className="hv2-why-btn" href="/contact-us/">
            Let&rsquo;s Discuss Your Project {arrow}
          </Link>
          <Link className="hv2-about-link" href="/about-us/">
            Learn More About SSA Soft {arrow}
          </Link>
        </div>

        <div className="hv2-why-reasons">
          <p id="hv2-why-list-label" className="hv2-why-label">Businesses work with SSA Soft because they need:</p>
          <ul className="hv2-why-list" aria-labelledby="hv2-why-list-label">
            {reasons.map((r, i) => (
              <li key={r.strong} className={"hv2-why-item" + (i === 0 ? " is-featured" : "")}>
                <span className="hv2-why-check" aria-hidden="true">
                  <svg viewBox="0 0 448 512" fill="currentColor">
                    <path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z" />
                  </svg>
                </span>
                <p>
                  <strong>{r.strong}</strong>
                  {r.rest}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

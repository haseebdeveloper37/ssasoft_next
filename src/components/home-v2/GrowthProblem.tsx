import Link from "next/link";

const rows = [
  { from: "Manual workarounds", to: "Clearer workflows" },
  { from: "Slow decisions", to: "Stronger control" },
  { from: "Disconnected tools", to: "Connected systems" },
  { from: "Stretched operations", to: "Technology that scales" },
];

function RightArrow() {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path d="M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-105.4 105.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" />
    </svg>
  );
}

export default function GrowthProblem() {
  return (
    <section className="hv2-growth" aria-labelledby="hv2-growth-heading">
      <div className="hv2-container hv2-growth-grid">
        <div className="hv2-growth-copy">
          <span className="hv2-kicker">The growth problem</span>
          <h2 id="hv2-growth-heading">When Growth Gets Harder to Manage</h2>
          <p>
            Growth becomes harder when teams rely on workarounds, decisions move slower, and daily operations stretch
            beyond what current systems can support.
          </p>
          <p>
            SSA Soft helps businesses turn that friction into scalable digital foundations built for clearer workflows,
            stronger control, and technology that can grow with the business.
          </p>
          <Link className="hv2-about-link" href="/about-us/">
            Learn More About SSA Soft
            <svg viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M0.997515 9.80531L0.000355244 8.80815L7.41513 1.38059H1.68786L1.70064 -8.91685e-05H9.79297V8.10502H8.3995L8.41229 2.37775L0.997515 9.80531Z" fill="currentColor" />
            </svg>
          </Link>
        </div>

        <div className="hv2-growth-card">
          <table className="hv2-growth-table">
            <thead>
              <tr>
                <th scope="col">Friction today</th>
                <th scope="col">Scalable systems</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.from}>
                  <td>{r.from}</td>
                  <td>
                    <RightArrow />
                    <span>{r.to}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

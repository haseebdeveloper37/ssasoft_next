import Link from "next/link";

// Icon paths come from the WordPress reference (48×48, drawn inside a rounded tile).
const models: { title: [string, string]; text: string; paths: string[] }[] = [
  {
    title: ["Project-Based", "Development"],
    text: "For businesses that need a complete website, software product, mobile app, AI tool, e-commerce platform, or cloud-based system.",
    paths: [
      "M20.7002 15.2H17.4002C16.8167 15.2 16.2571 15.4317 15.8446 15.8443C15.432 16.2569 15.2002 16.8165 15.2002 17.4V32.7999C15.2002 33.3834 15.432 33.943 15.8446 34.3556C16.2571 34.7682 16.8167 34.9999 17.4002 34.9999H30.6002C31.1837 34.9999 31.7433 34.7682 32.1558 34.3556C32.5684 33.943 32.8002 33.3834 32.8002 32.7999V17.4C32.8002 16.8165 32.5684 16.2569 32.1558 15.8443C31.7433 15.4317 31.1837 15.2 30.6002 15.2H27.3002",
      "M21.8002 13H26.2002C26.8077 13 27.3002 13.4925 27.3002 14.1V16.3C27.3002 16.9075 26.8077 17.4 26.2002 17.4H21.8002C21.1927 17.4 20.7002 16.9075 20.7002 16.3V14.1C20.7002 13.4925 21.1927 13 21.8002 13Z",
      "M19.6006 25.1L22.9006 28.4L28.4006 21.8",
    ],
  },
  {
    title: ["Dedicated Technology", "Teams"],
    text: "For companies that need developers, designers, QA engineers, DevOps experts, or technical specialists without the overhead of hiring in-house.",
    paths: [
      "M27.3002 17.9499C27.3002 19.7724 25.8227 21.2499 24.0002 21.2499C22.1777 21.2499 20.7002 19.7724 20.7002 17.9499C20.7002 16.1274 22.1777 14.6499 24.0002 14.6499C25.8227 14.6499 27.3002 16.1274 27.3002 17.9499Z",
      "M16.8504 16.2998C16.121 16.2998 15.4216 16.5895 14.9058 17.1053C14.3901 17.621 14.1004 18.3205 14.1004 19.0498C14.1004 19.7792 14.3901 20.4786 14.9058 20.9943C15.4216 21.5101 16.121 21.7998 16.8504 21.7998M31.1504 16.2998C31.8797 16.2998 32.5792 16.5895 33.0949 17.1053C33.6107 17.621 33.9004 18.3205 33.9004 19.0498C33.9004 19.7792 33.6107 20.4786 33.0949 20.9943C32.5792 21.5101 31.8797 21.7998 31.1504 21.7998M15.7504 25.6498C14.7293 25.6498 13.75 26.0554 13.028 26.7774C12.306 27.4995 11.9004 28.4787 11.9004 29.4998V32.2498H15.2004M32.2504 25.6498C33.2715 25.6498 34.2507 26.0554 34.9728 26.7774C35.6948 27.4995 36.1004 28.4787 36.1004 29.4998V32.2498H32.8004",
      "M17.9502 33.3499V30.0499C17.9502 28.8829 18.4138 27.7638 19.2389 26.9386C20.0641 26.1135 21.1832 25.6499 22.3502 25.6499H25.6502C26.8171 25.6499 27.9363 26.1135 28.7615 26.9386C29.5866 27.7638 30.0502 28.8829 30.0502 30.0499V33.3499H17.9502Z",
    ],
  },
  {
    title: ["Consulting & Digital", "Strategy"],
    text: "For organizations that need technical planning, system modernization, process automation, cloud strategy, or digital transformation guidance.",
    paths: [
      "M24.5954 13.0644C22.3689 12.9343 20.1555 13.4842 18.2487 14.641C16.3419 15.7978 14.8317 17.5068 13.9185 19.5416C13.0053 21.5763 12.7322 23.8406 13.1353 26.0341C13.5385 28.2276 14.5989 30.2468 16.1759 31.8238C17.753 33.4009 19.7721 34.4613 21.9657 34.8644C24.1592 35.2676 26.4235 34.9945 28.4582 34.0813C30.4929 33.168 32.202 31.6579 33.3588 29.7511C34.5156 27.8443 35.0654 25.6308 34.9354 23.4044M24.5954 17.5744C23.2361 17.4232 21.8634 17.698 20.6671 18.3609C19.4708 19.0237 18.5099 20.0419 17.9174 21.2746C17.3249 22.5072 17.1299 23.8935 17.3595 25.2418C17.5891 26.5901 18.2318 27.8337 19.1989 28.8008C20.166 29.7679 21.4097 30.4107 22.758 30.6403C24.1062 30.8699 25.4925 30.6749 26.7252 30.0824C27.9579 29.4898 28.976 28.529 29.6389 27.3327C30.3017 26.1364 30.5766 24.7637 30.4254 23.4044",
      "M24.0449 23.9543L31.7449 16.2543M31.7449 16.2543V12.9543M31.7449 16.2543H35.0449",
    ],
  },
];

export default function EngagementModels() {
  return (
    <section className="hv2-engage" aria-labelledby="hv2-engage-heading">
      <div className="hv2-container">
        <div className="hv2-engage-intro">
          <span className="hv2-kicker">Engagement models</span>
          <h2 id="hv2-engage-heading">
            Flexible Technology Support <br className="hv2-br-desktop" />
            for Every Stage of Growth
          </h2>
          <p>Every business has different technical needs. SSA Soft supports companies through flexible engagement models.</p>
        </div>

        <ul className="hv2-engage-grid">
          {models.map((m, i) => (
            <li key={m.title.join(" ")} className={"hv2-engage-card" + (i === 0 ? " is-featured" : "")}>
              <svg className="hv2-engage-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <rect width="48" height="48" rx="10" fill="#E8EDFB" />
                <g stroke="#155DFC" strokeWidth="1.98" strokeLinecap="round" strokeLinejoin="round">
                  {m.paths.map((d) => (
                    <path key={d} d={d} />
                  ))}
                </g>
              </svg>
              <h3>
                {m.title[0]} <br className="hv2-br-desktop" />
                {m.title[1]}
              </h3>
              <p>{m.text}</p>
              <Link className="hv2-about-link" href="/contact-us/">
                Learn More<span className="hv2-sr-only"> about {m.title.join(" ")}</span>
                <svg viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M0.997515 9.80531L0.000355244 8.80815L7.41513 1.38059H1.68786L1.70064 -8.91685e-05H9.79297V8.10502H8.3995L8.41229 2.37775L0.997515 9.80531Z" fill="currentColor" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import CompanyFilm from "./CompanyFilm";

// The stats strip (2007 / 120+ / 100+ / USA) is hidden for now. Set to true to show it again.
const SHOW_STATS = false;

const stats = [
  {
    value: "2007",
    label: "Since",
    icon: (
      <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="2.125" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 7.4375H25.5C27.2604 7.4375 28.6875 8.86459 28.6875 10.625V25.5C28.6875 27.2604 27.2604 28.6875 25.5 28.6875H8.5C6.73959 28.6875 5.3125 27.2604 5.3125 25.5V10.625C5.3125 8.86459 6.73959 7.4375 8.5 7.4375Z" />
        <path d="M10.625 5.3125V9.5625M23.375 5.3125V9.5625M5.3125 13.8125H28.6875" />
        <path d="M11.6875 19.125H14.875C15.4618 19.125 15.9375 19.6007 15.9375 20.1875V23.375C15.9375 23.9618 15.4618 24.4375 14.875 24.4375H11.6875C11.1007 24.4375 10.625 23.9618 10.625 23.375V20.1875C10.625 19.6007 11.1007 19.125 11.6875 19.125Z" />
      </svg>
    ),
  },
  {
    value: "120+",
    label: "Professionals",
    icon: (
      <svg viewBox="0 0 29 29" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23.2443 8.81833C23.2394 10.5097 21.8642 11.8768 20.1728 11.8718C18.4815 11.8668 17.1144 10.4916 17.1194 8.80028C17.1244 7.10891 18.4995 5.74183 20.1909 5.74682C21.8822 5.7518 23.2493 7.12696 23.2443 8.81833Z" />
        <path d="M20.1636 14.9343C22.351 14.9408 23.6579 16.8696 23.6506 19.3196L23.6378 23.6946L20.1378 23.6843" />
        <path d="M13.6233 7.47738C13.6183 9.16875 12.2431 10.5358 10.5517 10.5308C8.86038 10.5259 7.4933 9.1507 7.49828 7.45934C7.50326 5.76797 8.87843 4.40089 10.5698 4.40587C12.2612 4.41086 13.6282 5.78602 13.6233 7.47738Z" />
        <path d="M4.38848 23.6378L4.40137 19.2628C4.41142 15.8503 7.1319 13.1458 10.5444 13.1559C13.9569 13.1659 16.6614 15.8864 16.6513 19.2989L16.6384 23.6739L4.38848 23.6378Z" />
      </svg>
    ),
  },
  {
    value: "100+",
    label: "Projects",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.25 28.75V11.25C6.25 9.875 7.375 8.75 8.75 8.75H15L18.75 12.5H31.25C32.625 12.5 33.75 13.625 33.75 15V28.75C33.75 30.125 32.625 31.25 31.25 31.25H8.75C7.375 31.25 6.25 30.125 6.25 28.75Z" />
        <path d="M13.75 21.25L18.125 25.625L26.25 17.5" />
      </svg>
    ),
  },
  {
    value: "USA",
    label: "Headquartered",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 33.75C16.25 29.375 8.75 22.125 8.75 17.5C8.75 14.5163 9.93526 11.6548 12.045 9.54505C14.1548 7.43526 17.0163 6.25 20 6.25C22.9837 6.25 25.8452 7.43526 27.955 9.54505C30.0647 11.6548 31.25 14.5163 31.25 17.5C31.25 22.125 23.75 29.375 20 33.75Z" />
        <path d="M23.75 17.5C23.75 19.5711 22.0711 21.25 20 21.25C17.9289 21.25 16.25 19.5711 16.25 17.5C16.25 15.4289 17.9289 13.75 20 13.75C22.0711 13.75 23.75 15.4289 23.75 17.5Z" />
      </svg>
    ),
  },
];

export default function AboutV2() {
  return (
    <section className="hv2-about" aria-labelledby="hv2-about-heading">
      <div className="hv2-about-top">
        <div className="hv2-container">
          <div className="hv2-about-intro">
            <div>
              <span className="hv2-kicker">About SSA Soft</span>
              <h2 id="hv2-about-heading">Meet SSA Soft, Your Technology Partner</h2>
            </div>
            <div className="hv2-about-copy">
              <p className="hv2-about-lead">
                SSA Soft is a software development company helping businesses turn ideas, operational challenges, and
                digital goals into reliable technology solutions.
              </p>
              <p>
                With a practical understanding of business operations and modern technology, SSA Soft supports
                organizations that need scalable digital systems built around real business needs.
              </p>
              <Link className="hv2-about-link" href="/about-us/">
                Learn More About SSA Soft
                <svg viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M0.997515 9.80531L0.000355244 8.80815L7.41513 1.38059H1.68786L1.70064 -8.91685e-05H9.79297V8.10502H8.3995L8.41229 2.37775L0.997515 9.80531Z" fill="currentColor" />
                </svg>
              </Link>
            </div>
          </div>

          {SHOW_STATS && (
          <ul className="hv2-stats">
            {stats.map((s, i) => (
              <li key={s.label} className={"hv2-stat" + (i === 0 ? " is-featured" : "")}>
                <span className="hv2-stat-icon" aria-hidden="true">{s.icon}</span>
                <span className="hv2-stat-text">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </span>
              </li>
            ))}
          </ul>
          )}
        </div>
      </div>

      <div className="hv2-about-film">
        <div className="hv2-container">
          <CompanyFilm />
        </div>
      </div>
    </section>
  );
}

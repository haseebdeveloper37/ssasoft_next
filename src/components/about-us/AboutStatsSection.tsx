import Image from "next/image";

const companyStats = [
  {
    title: "USA",
    detail: "Headquarter",
    image: "/images/about-location.png",
  },
  {
    title: "120+",
    detail: "Qualified Engineers",
    image: "/images/about-engineers.png",
  },
  {
    title: "100+",
    detail: "Projects",
    image: "/images/about-projects.png",
  },
  {
    title: "2007",
    detail: "Established",
    image: "/images/about-established.png",
  },
];

export default function AboutStatsSection() {
  return (
    <section className="about-stats" aria-label="Company facts">
      <ul className="about-stats-grid">
        {companyStats.map((stat) => (
          <li className="about-stat-card" key={stat.title}>
            <Image src={stat.image} alt="" width={128} height={128} sizes="56px" />
            <div>
              <h2>{stat.title}</h2>
              <p>{stat.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

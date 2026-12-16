import Image from "next/image";
import Link from "next/link";

const featured: { title: string; text: string; icon: string; href?: string }[] = [
  {
    title: "Mobile App Development",
    text: "We select the best stack for your objectives, whether they are cross-platform efficiency (Flutter & React Native) or performance-focused native development (Swift & Kotlin).",
    icon: "/images/about-featured-mobile.png",
    href: "/services/mobile-app-development/",
  },
  {
    title: "Software Development",
    text: "Our proficiency in desktop and web applications guarantees that each solution is reliable, user-friendly and compliant with current technological requirements.",
    icon: "/images/about-featured-software.png",
    href: "/services/custom-software-development/",
  },
  {
    title: "Resource Augmentation",
    text: "Best suited for startups, agencies and businesses that need to cut down on hiring costs, scale rapidly and maintain agility in a fast-paced digital culture.",
    icon: "/images/about-featured-resource.png",
  },
  {
    title: "Cooperate Branding",
    text: "To increase visibility, encourage interaction and spread your message across all platforms, we combine branding with SEO, digital marketing and social media.",
    icon: "/images/about-featured-branding.png",
  },
];

export default function AboutFeaturedServices() {
  return (
    <section className="about-featured" aria-labelledby="about-featured-heading">
      <div className="about-featured-container">
        <p className="about-featured-kicker">- Featured Services</p>
        <h2 id="about-featured-heading">
          Services <span>We Provide</span>
        </h2>

        <div className="about-featured-grid">
          {featured.map((item) => {
            const icon = <Image src={item.icon} alt="" width={72} height={72} />;
            return (
              <article className="about-featured-card" key={item.title}>
                <div className="about-featured-icon">
                  {item.href ? (
                    <Link href={item.href} tabIndex={-1} aria-hidden="true">
                      {icon}
                    </Link>
                  ) : (
                    icon
                  )}
                </div>
                <h3>{item.href ? <Link href={item.href}>{item.title}</Link> : item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

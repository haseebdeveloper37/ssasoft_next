import Image from "next/image";

const technologies = [
  { name: "Python", image: "/images/technology-python.png" },
  { name: "JAVA", image: "/images/technology-java.png" },
  { name: "PHP", image: "/images/technology-php.png" },
  { name: "Laravel", image: "/images/technology-laravel.png" },
  { name: "Angular", image: "/images/technology-angular.svg" },
  { name: "Kubernetes", image: "/images/technology-kubernetes.png" },
  { name: "AWS Services", image: "/images/technology-aws.png" },
  { name: "Android", image: "/images/technology-android.png" },
  { name: "iOS", image: "/images/technology-ios.png" },
  { name: "Flutter", image: "/images/technology-flutter.png" },
  { name: "React Native", image: "/images/technology-react-native.jpg" },
  { name: "React", image: "/images/technology-react.png" },
  { name: "WordPress", image: "/images/technology-wordpress.png" },
  { name: "Postman", image: "/images/technology-postman.jpg" },
];

export default function TechnologySection() {
  return (
    <section
      className="technology-section"
      id="technologies"
      aria-labelledby="technology-heading"
    >
      <div className="technology-container">
        <header className="technology-intro">
          <p className="technology-kicker">- Technologies</p>
          <h2 id="technology-heading">
            Our Experts Excel In <span>All Business</span>
          </h2>
        </header>

        <ul className="technology-grid">
          {technologies.map((technology) => (
            <li className="technology-card" key={technology.name}>
              <Image
                className="technology-logo"
                src={technology.image}
                alt={`${technology.name} logo`}
                width={128}
                height={128}
                sizes="72px"
              />
              <h3>{technology.name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

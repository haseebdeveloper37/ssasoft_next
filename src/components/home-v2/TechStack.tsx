import Image from "next/image";

type Tech = { file: string; name: string };

const rowOne: Tech[] = [
  { file: "react.png", name: "React" },
  { file: "apple.png", name: "Apple iOS" },
  { file: "android.png", name: "Android" },
  { file: "python.png", name: "Python" },
  { file: "java.png", name: "Java" },
  { file: "laravel.png", name: "Laravel" },
  { file: "wordpress.png", name: "WordPress" },
  { file: "shopify.png", name: "Shopify" },
  { file: "langchain.png", name: "LangChain" },
  { file: "vuejs.jpg", name: "Vue.js" },
  { file: "jmeter.png", name: "Apache JMeter" },
  { file: "postman.jpg", name: "Postman" },
  { file: "php.png", name: "PHP" },
  { file: "canva.png", name: "Canva" },
  { file: "swift.png", name: "Swift" },
  { file: "react-native.jpg", name: "React Native" },
  { file: "gemini.jpg", name: "Google Gemini" },
  { file: "openai.webp", name: "OpenAI" },
];

const rowTwo: Tech[] = [
  { file: "rails.svg", name: "Ruby on Rails" },
  { file: "kotlin.png", name: "Kotlin" },
  { file: "figma.png", name: "Figma" },
  { file: "adobe-xd.png", name: "Adobe XD" },
  { file: "docker.png", name: "Docker" },
  { file: "kubernetes.png", name: "Kubernetes" },
  { file: "github.png", name: "GitHub" },
  { file: "jira.png", name: "Jira" },
  { file: "seo.png", name: "SEO" },
  { file: "aws.png", name: "AWS" },
  { file: "azure.svg", name: "Microsoft Azure" },
  { file: "digitalocean.png", name: "DigitalOcean" },
  { file: "unity.png", name: "Unity" },
  { file: "bitbucket.png", name: "Bitbucket" },
  { file: "django.svg", name: "Django" },
  { file: "nodejs.png", name: "Node.js" },
  { file: "nestjs.png", name: "NestJS" },
  { file: "angular.svg", name: "Angular" },
];

function Marquee({ items, reverse = false }: { items: Tech[]; reverse?: boolean }) {
  return (
    <div className={"hv2-marquee" + (reverse ? " is-reverse" : "")}>
      <div className="hv2-marquee-track">
        {/* Two copies so the -50% loop is seamless; the copy is hidden from assistive tech. */}
        {[0, 1].map((copy) => (
          <ul key={copy} className="hv2-marquee-group" aria-hidden={copy === 1 || undefined}>
            {items.map((t) => (
              <li key={t.file} className="hv2-tech-logo">
                <Image src={`/images/tech/${t.file}`} alt={copy === 1 ? "" : t.name} width={160} height={70} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="hv2-tech" aria-labelledby="hv2-tech-heading">
      <div className="hv2-container">
        <div className="hv2-tech-intro">
          <span className="hv2-kicker">Technology stack</span>
          <h2 id="hv2-tech-heading">Technologies We Work With</h2>
          <p>SSA Soft works with modern technologies across AI, software, web, mobile, cloud, design, and delivery.</p>
        </div>
        <Marquee items={rowOne} />
        <Marquee items={rowTwo} reverse />
      </div>
    </section>
  );
}

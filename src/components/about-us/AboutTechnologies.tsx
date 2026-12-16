/* eslint-disable @next/next/no-img-element */

const rowOne: [string, string][] = [
  ["react.png", "React"],
  ["apple.png", "Apple iOS"],
  ["android.png", "Android"],
  ["python.png", "Python"],
  ["java.png", "Java"],
  ["laravel.png", "Laravel"],
  ["wordpress.png", "WordPress"],
  ["shopify.png", "Shopify"],
  ["langchain.png", "LangChain"],
  ["vuejs.jpg", "Vue.js"],
  ["jmeter.png", "Apache JMeter"],
  ["postman.jpg", "Postman"],
  ["php.png", "PHP"],
  ["canva.png", "Canva"],
  ["swift.png", "Swift"],
  ["react-native.jpg", "React Native"],
  ["gemini.jpg", "Google Gemini"],
  ["openai.webp", "OpenAI"],
];

const rowTwo: [string, string][] = [
  ["rails.svg", "Ruby on Rails"],
  ["kotlin.png", "Kotlin"],
  ["figma.png", "Figma"],
  ["adobe-xd.png", "Adobe XD"],
  ["docker.png", "Docker"],
  ["kubernetes.png", "Kubernetes"],
  ["github.png", "GitHub"],
  ["jira.png", "Jira"],
  ["seo.png", "SEO"],
  ["aws.png", "AWS"],
  ["azure.svg", "Microsoft Azure"],
  ["digitalocean.png", "DigitalOcean"],
  ["unity.png", "Unity"],
  ["bitbucket.png", "Bitbucket"],
  ["django.svg", "Django"],
  ["nodejs.png", "Node.js"],
  ["nestjs.png", "NestJS"],
  ["angular.svg", "Angular"],
];

function Row({ logos, reverse }: { logos: [string, string][]; reverse?: boolean }) {
  return (
    <div className="about-tech-slider">
      <ul className={"about-tech-track" + (reverse ? " is-reverse" : "")}>
        {/* The list is rendered twice so the loop is seamless; the copy is hidden from screen readers. */}
        {[0, 1].map((copy) =>
          logos.map(([file, name]) => (
            <li className="about-tech-logo" key={`${copy}-${file}`} aria-hidden={copy === 1 || undefined}>
              <img src={`/images/tech/${file}`} alt={copy === 0 ? name : ""} loading="lazy" decoding="async" />
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

export default function AboutTechnologies() {
  return (
    <section className="about-tech" aria-labelledby="about-tech-heading">
      <div className="about-tech-container">
        <p className="about-tech-kicker">- Technologies</p>
        <h2 id="about-tech-heading">
          Technologies We <span>Specialize In</span>
        </h2>
      </div>
      {/* Logo rows sit outside the 1140px container so they run edge to edge. */}
      <Row logos={rowOne} />
      <Row logos={rowTwo} reverse />
    </section>
  );
}

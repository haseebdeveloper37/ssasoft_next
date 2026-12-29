export type ServiceCard = {
  title: string;
  description: string;
  image: string;
  alt: string;
  href?: string;
};
export const serviceCards: ServiceCard[] = [
  {
    title: "AI Development Services",
    description:
      "Build custom AI solutions from machine learning models to intelligent automation, that cut manual work and power smarter business decisions.",
    image: "ai-development.webp",
    alt: "AI development services illustrated by a software developer working alongside a humanoid AI robot",
    href: "/services/ai-development/",
  },
  {
    title: "Web Development Services",
    description:
      "Fast, secure, and fully responsive websites and web applications engineered to convert visitors into customers on every device.",
    image: "web-development.webp",
    alt: "Web development services represented by a laptop displaying code, website interfaces, and development tools",
    href: "/services/web-development/",
  },
  {
    title: "Mobile App Development Services",
    description:
      "Native and cross-platform apps for iOS and Android, built for smooth performance, intuitive UX, and lasting user engagement.",
    image: "mobile-app-development.webp",
    alt: "Mobile app development services illustrated by a designer planning application interfaces and wireframes",
    href: "/services/mobile-app-development/",
  },
  {
    title: "Custom Software Development Services",
    description:
      "Tailor-made software built around your exact workflows, scalable, secure, and designed to solve what off-the-shelf tools can’t.",
    image: "custom-software-development.webp",
    alt: "Custom software development services represented by a developer writing and reviewing application code",
    href: "/services/custom-software-development/",
  },
  {
    title: "Ecommerce Development Services",
    description:
      "High-performing online stores with seamless checkout, secure payment integration, and the scalability to grow alongside your sales.",
    image: "ecommerce-development.webp",
    alt: "Ecommerce development services illustrated by an online shopping platform displayed on a laptop",
    href: "/services/ecommerce-development/",
  },
  {
    title: "Graphic Design Services",
    description:
      "Brand identities, UI/UX, and marketing visuals that make your business look credible, consistent, and impossible to ignore.",
    image: "graphic-design.webp",
    alt: "Graphic design services represented by creative professionals reviewing digital layouts and color palettes",
  },
  {
    title: "Digital Marketing Services",
    description:
      "SEO, PPC, and social campaigns that put your brand in front of ready-to-buy audiences and turn clicks into revenue.",
    image: "digital-marketing.webp",
    alt: "Digital marketing services illustrated by online advertising, social media, and campaign icons above a laptop",
    href: "/services/digital-marketing/",
  },
  {
    title: "IT Consulting Services",
    description:
      "Expert guidance to align your technology stack with business goals, reduce IT costs, and remove operational bottlenecks.",
    image: "it-consulting.webp",
    alt: "IT consulting services represented by business professionals discussing technology solutions and digital systems",
    href: "/services/custom-software-development/software-development-consulting/",
  },
  {
    title: "Digital Transformation Consulting Services",
    description:
      "Modernize legacy systems and processes with a clear roadmap that turns digital investment into measurable business growth.",
    image: "digital-transformation.webp",
    alt: "Digital transformation consulting services illustrated by connected cloud, automation, and business technology icons",
    href: "/services/custom-software-development/legacy-application-modernization/",
  },
  {
    title: "IT Staff Augmentation Services",
    description:
      "Scale your team quickly with vetted developers, designers, and engineers who plug straight into your existing workflow.",
    image: "it-staff-augmentation.webp",
    alt: "IT staff augmentation services represented by a team of technology professionals working on software projects",
  },
];

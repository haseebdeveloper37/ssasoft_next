import {
  Code2,
  Compass,
  FlaskConical,
  Map as MapIcon,
  Palette,
  Plug,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const softwareProductDevelopment: AiPageContent = {
  path: "/services/custom-software-development/software-product-development/",
  meta: {
    title: "Software Product Development Services | Beyond Launch",
    description:
      "Have a product to launch or improve? SSA Soft's software product development services span UX, engineering, testing and releases. Tell us what you're building.",
  },
  hero: {
    title: "Software Product [Development Services]",
    text: "SSA Soft delivers end-to-end software product development services for businesses building new digital products or improving existing platforms. We combine product strategy, UX/UI design, scalable engineering, testing, deployment, and ongoing optimization to create secure, user-focused solutions that reduce risk, accelerate launch, and support long-term business growth in competitive digital markets.",
    cta: { label: "Let's Discuss Your Product", href: "/contact-us/" },
    cards: [
      { label: "Strategy", icon: Compass },
      { label: "Design", icon: Palette },
      { label: "Development", icon: Code2 },
      { label: "Growth", icon: TrendingUp },
    ],
  },
  why: {
    kicker: "- Why Software Product",
    title: "Why [Software Product Development] Matters",
    paragraphs: [
      "A well-planned software product helps a business solve real customer problems, improve daily operations, and create new revenue opportunities. Instead of adding features without direction, product development aligns user needs, business goals, and technology. This reduces wasted effort and gives the product a clear purpose from the beginning.",
      "With the right strategy, businesses can validate ideas, launch faster, collect user feedback, and improve continuously. Scalable architecture also supports future features, integrations, and growing demand. SSA Soft's software product development services help reduce technical risk, strengthen customer experience, and build digital products that remain useful, competitive, and ready for long-term growth.",
    ],
    card: {
      title: "Transform Software Ideas into Powerful Products",
      image: "/images/spd-why-card.webp",
      items: ["Product Engineering", "UI/UX Development", "Feature Development", "Product Scaling"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Full-Cycle Custom Software Product] Development Services",
    text: "Every product begins at a different stage. You may have an idea, a prototype, an MVP, or an existing platform that needs improvement. SSA Soft provides the product development services required to move it forward.",
    items: [
      {
        title: "Product Discovery and Consulting",
        text: "We explore your idea, users, competitors, business model, and technical requirements. This creates a clear product direction before development begins.",
        icon: Search,
      },
      {
        title: "Product Strategy and Roadmapping",
        text: "We define product goals, core features, milestones, priorities, dependencies, and release phases. You receive a practical roadmap for delivery.",
        icon: MapIcon,
      },
      {
        title: "Proof of Concept and MVP Development",
        text: "Validate technical feasibility with a proof of concept. Launch an MVP with the essential features needed to test demand and gather feedback.",
        icon: FlaskConical,
      },
      {
        title: "UX/UI and Product Design",
        text: "We create user flows, wireframes, prototypes, and polished interfaces. Every screen is designed around clarity, usability, and user goals.",
        icon: Palette,
      },
      {
        title: "Custom Software Product Development",
        text: "Our team builds web, mobile, cloud, and enterprise products around your requirements. Each solution is designed for performance, maintainability, and growth.",
        icon: Code2,
      },
      {
        title: "API and System Integration",
        text: "Connect your product with CRMs, ERPs, payment gateways, analytics tools, cloud platforms, and third-party services through secure APIs.",
        icon: Plug,
      },
      {
        title: "Software Product Modernization",
        text: "Improve an existing product through code refactoring, interface redesign, cloud migration, architecture upgrades, security improvements, or new features.",
        icon: RefreshCw,
      },
      {
        title: "QA, DevOps and Product Support",
        text: "We test functionality, usability, performance, integrations, and security. After launch, we monitor the product and deliver updates based on changing needs.",
        icon: ShieldCheck,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our Software Product Development Process",
    text: "Our process keeps product strategy, design, engineering, and business goals connected from the first discussion to post-launch improvement.",
    center: {
      title: "Our [Software Product Development] Process",
      text: "Our process keeps product strategy, design, engineering, and business goals connected from the first discussion to post-launch improvement.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discover and Validate",
        text: "We study the product idea, users, market, competitors, and business opportunity. We also identify major assumptions, risks, and technical constraints.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Define the Product Strategy",
        text: "We define the value proposition, user groups, product goals, feature priorities, and success metrics. This gives every stakeholder a shared direction.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Design the User Experience",
        text: "Our designers create user journeys, wireframes, clickable prototypes, and interface designs. Early validation helps prevent expensive usability problems later.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Plan the Architecture and Technology",
        text: "We select the right technology stack, database, cloud environment, integrations, and security approach. The architecture is planned around current needs and future growth.",
        icon: icon("architecture.svg"),
        size: 36,
        angle: 90,
      },
      {
        title: "Develop in Agile Sprints",
        text: "Developers build prioritized features in manageable iterations. Regular demonstrations provide visibility and allow feedback throughout development.",
        icon: icon("agile.svg"),
        size: 38,
        angle: 139,
      },
      {
        title: "Test, Secure and Refine",
        text: "We perform functional, integration, usability, performance, and security testing. Issues are resolved before the release reaches real users.",
        icon: icon("search.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Launch, Measure and Improve",
        text: "We deploy the product and monitor its performance. Product analytics, user behavior, and customer feedback guide future releases and feature improvements.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies That Support Reliable Product Growth]",
    text: "We choose technologies according to the product's requirements, expected users, integrations, security needs, and growth plans.",
    // Rows: two half cards | two half cards | one full-width card.
    groups: [
      {
        title: "Web Development",
        cols: 2,
        items: ["React", "Angular", "PHP", "Laravel", "Python", "Java"],
      },
      {
        title: "Cloud and DevOps",
        cols: 2,
        items: [
          "AWS",
          "Kubernetes",
          "Cloud Deployment",
          "CI/CD Pipelines",
          "Release Automation",
          "Application Monitoring",
        ],
      },
      {
        title: "APIs and Quality Engineering",
        cols: 2,
        items: [
          "REST APIs",
          "Third-Party Integrations",
          "Postman",
          "Automated Testing",
          "Performance Testing",
          "Security Testing",
        ],
      },
      {
        title: "Mobile Development",
        cols: 2,
        items: ["Flutter", "React Native", "Android", "iOS"],
      },
      {
        title: "AI and Intelligent Product Features",
        cols: 4,
        items: [
          "OpenAI",
          "Gemini",
          "Anthropic",
          "TensorFlow",
          "PyTorch",
          "Recommendation Engines",
          "Intelligent Automation",
          "Natural Language Processing",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Software Products Designed Around] Industry Workflows",
    text: "Every industry has different users, processes, data requirements, and compliance considerations. Our product development approach can be adapted to the operating needs of growing businesses and established enterprises.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare and Wellness",
        text: "Patient portals, scheduling platforms, workflow systems, reporting tools, and secure healthcare applications.",
        image: industry("spd-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance and FinTech",
        text: "Payment solutions, financial dashboards, automation platforms, customer portals, and data-driven applications.",
        image: industry("spd-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and E-Commerce",
        text: "Customer applications, inventory systems, order management tools, marketplaces, and personalized shopping platforms.",
        image: industry("retail-2.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Subscription platforms, multi-tenant applications, dashboards, administration panels, and cloud-based business products.",
        image: industry("spd-saas.png"),
        href: "#",
      },
      {
        title: "Manufacturing and Supply Chain",
        text: "Inventory platforms, process monitoring, production systems, reporting dashboards, and workflow integrations.",
        image: industry("spd-manufacturing.png"),
        href: "#",
      },
      {
        title: "Logistics and Operations",
        text: "Tracking systems, fleet platforms, workflow automation, scheduling tools, and real-time operational dashboards.",
        image: industry("spd-logistics.webp"),
        href: "#",
      },
      {
        title: "Education and Training",
        text: "Learning platforms, course management systems, student portals, assessment tools, and collaborative applications.",
        image: industry("ml-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Client portals, case management tools, booking systems, document workflows, and internal business platforms.",
        image: industry("spd-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Partner With [SSA Soft]",
    text: "A strong product requires more than developers. It needs business clarity, thoughtful design, reliable engineering, continuous testing, and a team that remains focused on the product's purpose.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Support Beyond Launch",
        text: "We continue improving performance, resolving issues, and developing features as your product and users evolve.",
      },
      {
        title: "Agile and Transparent Collaboration",
        text: "Regular communication, demonstrations, and feedback loops keep stakeholders involved throughout development.",
      },
      {
        title: "Cross-Functional Expertise",
        text: "Product strategists, designers, developers, QA engineers, and project managers work toward one shared product vision.",
      },
      {
        title: "Product-First Thinking",
        text: "We begin with the user problem and business opportunity. Technology decisions follow the product strategy.",
      },
      {
        title: "Clear Delivery Roadmap",
        text: "You receive defined priorities, milestones, sprint goals, and deliverables. This keeps the project understandable and manageable.",
      },
      {
        title: "Scalable Architecture",
        text: "We build products with future users, features, integrations, and performance demands in mind.",
      },
    ],
  },
  cta: {
    title: "Build a Software Product Ready to Compete and Scale",
    text: "Move forward with a clear product strategy, reliable engineering, and a development team focused on your business goals. Whether you are planning a new product, launching an MVP, or improving an existing platform, SSA Soft can help you reduce risk, accelerate delivery, and build a solution designed for real users and long-term growth.",
    button: { label: "Let's Build Your Product", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How do you validate a software product idea before development?",
        a: "We review the target users, business model, market demand, technical feasibility, and core features. This helps reduce risk before investing in full-scale development.",
      },
      {
        q: "Can the software product integrate with our existing systems?",
        a: "Yes. We can integrate the product with existing CRMs, ERPs, payment gateways, cloud platforms, analytics tools, databases, and third-party APIs based on technical compatibility.",
      },
      {
        q: "How do you protect our product idea and business data?",
        a: "We follow secure development practices, controlled access, data protection measures, and confidentiality requirements. An NDA can also be signed before detailed product discussions begin.",
      },
      {
        q: "Should we begin with a proof of concept or an MVP?",
        a: "A proof of concept tests technical feasibility. An MVP is better when you need a usable product to validate demand and collect customer feedback.",
      },
      {
        q: "Can SSA Soft improve an existing software product?",
        a: "Yes. We can modernize the interface, architecture, codebase, integrations, cloud infrastructure, security, performance, or product features.",
      },
    ],
  },
};

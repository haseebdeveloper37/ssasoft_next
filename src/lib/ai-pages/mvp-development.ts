import {
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  LineChart,
  ListChecks,
  Monitor,
  Palette,
  PenTool,
  Plug,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const mvpDevelopment: AiPageContent = {
  path: "/services/custom-software-development/mvp-development/",
  meta: {
    title: "Minimum Viable Product MVP Development Services | SSA Soft",
    description:
      "Have a product idea but need user feedback? SSA Soft's MVP development services build a focused first release with essential features. Let's scope your MVP.",
  },
  hero: {
    title: "Minimum Viable Product [MVP Development Services]",
    text: "Build the right product before committing to full-scale development. SSA Soft provides MVP Development Services that help startups, product teams, and enterprises test demand with a focused, usable release. We define the core value, prioritize essential features, design the user experience, and build reliable web, mobile, or SaaS MVPs. Launch with measurable goals, learn from real users, and make your next product decision with strong evidence, greater clarity, and confidence.",
    cta: { label: "Let's Talk", href: "/contact-us/" },
    cards: [
      { label: "Ideation", icon: Lightbulb },
      { label: "Prototyping", icon: PenTool },
      { label: "Validation", icon: CheckCircle2 },
      { label: "Launch", icon: Rocket },
    ],
  },
  why: {
    kicker: "- Why MVP Development",
    title: "Build [Evidence Before You Build] at Scale",
    paragraphs: [
      "An MVP development gives your business a practical way to test whether customers understand, use, and value a product before full-scale development begins. It turns assumptions into measurable learning, helps teams focus on the features that matter most, and creates a clearer basis for product, budget, and market decisions with confidence.",
      "By releasing a focused, usable product to real users, you can measure adoption, collect feedback, identify friction, and validate commercial potential. These insights guide what to improve, remove, or expand next, helping you protect resources, shorten the path to market, and move toward scalable product development with greater product certainty.",
    ],
    card: {
      title: "Turn Your Idea into a Market-Ready MVP",
      image: "/images/mvp-why-card.webp",
      items: ["Rapid MVP Development", "Product Prototyping", "Core Feature Development", "Market Validation"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[End-to-End MVP] Development Services",
    text: "Our MVP Development Services cover every stage required to validate, design, build, test, and launch a focused product. Each service helps reduce assumptions, prioritize the right functionality, and create a usable first release that generates meaningful feedback from real users.",
    items: [
      {
        title: "Product Discovery and Concept Validation",
        text: "Evaluate the product idea, target users, market need, business model, and core assumptions before development begins.",
        icon: Search,
      },
      {
        title: "Market Research and User Validation",
        text: "Study competitors, user expectations, existing alternatives, and market demand to confirm the product solves a relevant problem.",
        icon: Users,
      },
      {
        title: "MVP Feature Prioritization",
        text: "Select the essential features needed to deliver the core value and test the product without unnecessary development scope.",
        icon: ListChecks,
      },
      {
        title: "Proof of Concept Development",
        text: "Test technical feasibility, integrations, or complex functionality before investing in complete MVP software development.",
        icon: FlaskConical,
      },
      {
        title: "MVP Prototype Design",
        text: "Create wireframes and interactive prototypes to demonstrate product workflows, gather early feedback, and refine the experience.",
        icon: PenTool,
      },
      {
        title: "MVP UI/UX Design",
        text: "Design clear user journeys and intuitive interfaces that help users understand and complete the product's main workflow.",
        icon: Palette,
      },
      {
        title: "Front-End Development",
        text: "Build responsive web or mobile interfaces that provide a smooth, accessible, and consistent experience across supported devices.",
        icon: Monitor,
      },
      {
        title: "Back-End Development",
        text: "Develop secure business logic, databases, user management, administration features, and server-side functionality for the MVP.",
        icon: Server,
      },
      {
        title: "API and Third-Party Integration",
        text: "Connect the MVP with payment gateways, CRMs, analytics tools, communication services, databases, and external platforms.",
        icon: Plug,
      },
      {
        title: "Quality Assurance and MVP Testing",
        text: "Test core features, user flows, integrations, usability, security, performance, and product stability before release.",
        icon: ShieldCheck,
      },
      {
        title: "Deployment and Launch Support",
        text: "Configure the production environment, deploy the MVP, set up monitoring, and support a controlled release to target users.",
        icon: Rocket,
      },
      {
        title: "Post-Launch Support and Improvement",
        text: "Use product analytics and user feedback to resolve issues, refine features, and prepare the validated MVP for further development.",
        icon: LineChart,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our MVP Development Process",
    text: "SSA Soft follows a focused MVP development process that connects product validation, user experience, engineering, testing, and measurable learning. Each stage keeps the first release aligned with real user needs and clear business goals.",
    center: {
      title: "Our [MVP Development] Process",
      text: "A focused process connecting validation, design, engineering, testing, and measurable learning.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Product Discovery and Validation",
        text: "Product discovery defines the target users, core problem, value proposition, market opportunity, and key assumptions the MVP must validate.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "MVP Scope and Feature Prioritization",
        text: "The first release is shaped around essential features that deliver the product's core value without adding unnecessary complexity or development cost.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "UI/UX Design and Prototyping",
        text: "User journeys, wireframes, interface designs, and interactive prototypes help refine the experience and reveal usability issues before development begins.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Technical Planning and Architecture",
        text: "A practical technical plan establishes the technology stack, database structure, integrations, security requirements, hosting environment, and scalable software architecture.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Agile MVP Development",
        text: "Focused development cycles bring the front end, back end, APIs, databases, user management, integrations, and product analytics together.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 139,
      },
      {
        title: "Quality Assurance and Launch",
        text: "Functional, usability, performance, security, integration, and compatibility testing prepare the MVP for a stable release to its intended users.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 188,
      },
      {
        title: "Measure, Learn, and Improve",
        text: "Product analytics and user feedback reveal what users value, where friction remains, and which features should guide the next development stage.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Selected for Speed, Stability,] and [Future Growth]",
    text: "We select technologies according to the MVP's functionality, expected users, integrations, launch timeline, and scaling requirements.",
    // Three rows of two half-width cards.
    groups: [
      {
        title: "Frontend Development",
        cols: 2,
        items: ["React", "Angular", "JavaScript", "TypeScript"],
      },
      {
        title: "Backend Development",
        cols: 2,
        items: ["Python", "Java", "PHP", "Laravel", "Node.js"],
      },
      {
        title: "Mobile Development",
        cols: 2,
        items: ["Flutter", "React Native", "Android", "iOS"],
      },
      {
        title: "Cloud and DevOps",
        cols: 2,
        items: ["AWS", "Docker", "Kubernetes", "CI/CD Pipelines", "Cloud Deployment", "Application Monitoring"],
      },
      {
        title: "Databases and Integrations",
        cols: 2,
        items: ["MySQL", "PostgreSQL", "MongoDB", "REST APIs", "Payment Gateways", "CRM and ERP Integrations"],
      },
      {
        title: "AI-Enabled MVPs",
        cols: 2,
        items: [
          "Generative AI",
          "AI Agents",
          "Natural Language Processing",
          "Predictive Analytics",
          "Recommendation Systems",
          "Intelligent Automation",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[MVP Development] Across Industries",
    text: "MVP development helps businesses test new digital products, workflows, and service models before committing to full-scale development. SSA Soft supports startups, product teams, and enterprises across established industries with focused MVPs designed for real users and measurable validation.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Test patient engagement tools, provider workflows, scheduling platforms, administrative systems, and healthcare service applications.",
        image: industry("rpa-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Build focused MVPs for onboarding, payments, reporting, approvals, reconciliation, and digital financial workflows.",
        image: industry("mvp-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Validate marketplaces, ecommerce features, inventory tools, loyalty platforms, vendor systems, and customer engagement products.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Validate subscription products, dashboards, customer portals, platform features, integrations, and new software business models.",
        image: industry("mvp-saas.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Test shipment tracking, dispatch, route planning, warehouse workflows, fleet tools, and delivery management concepts.",
        image: industry("rpa-logistics.webp"),
        href: "#",
      },
      {
        title: "Education",
        text: "Validate learning platforms, student tools, assessment systems, scheduling applications, content delivery, and administration workflows.",
        image: industry("nlp-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Test client portals, project management tools, document workflows, reporting platforms, collaboration systems, and digital service models.",
        image: industry("mvp-professional.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Develop MVPs for property management, tenant services, listing platforms, maintenance workflows, documents, and lead management.",
        image: industry("mvp-real-estate.png"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [MVP Development]",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Support Beyond the First Release",
        text: "We help analyse user feedback, improve performance, add features, and move the MVP toward a mature software product.",
      },
      {
        title: "Transparent Agile Delivery",
        text: "Regular updates, sprint reviews, and product demonstrations provide visibility throughout development.",
      },
      {
        title: "Scalable Technical Foundation",
        text: "We build the MVP so successful products can grow without requiring a complete rebuild.",
      },
      {
        title: "Business-First Product Planning",
        text: "We begin with the market problem, target user, and business opportunity, not with unnecessary functionality.",
      },
      {
        title: "Focused MVP Scope",
        text: "Our team prioritizes essential features and keeps the first release aligned with its validation goal.",
      },
      {
        title: "Cross-Functional Expertise",
        text: "Product consultants, UX/UI designers, developers, QA engineers, and DevOps specialists work together throughout delivery.",
      },
    ],
  },
  cta: {
    title: "Validate the Product Before Scaling the Investment",
    text: "Your product idea deserves more than assumptions. Give it a focused first release that real users can test, understand, and respond to. SSA Soft helps you define the right scope, build the essential experience, launch with measurable goals, and use real evidence to guide the next investment. Move forward with clarity, reduce unnecessary development, and create a stronger path from concept to scalable product growth with greater confidence and control.",
    button: { label: "Discuss Your MVP Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How do you decide which features belong in an MVP?",
        a: "We evaluate the main user problem, business goal, technical dependencies, and expected validation outcome. Only features essential to testing the product's core value are included.",
      },
      {
        q: "What is the difference between a prototype, proof of concept, and MVP?",
        a: "A prototype demonstrates the user experience, a proof of concept tests technical feasibility, and an MVP is a functional product released to gather real market feedback.",
      },
      {
        q: "Can SSA Soft develop an MVP for an existing business?",
        a: "Yes. We build MVPs for startups, growing companies, and established businesses testing new products, services, workflows, or digital revenue opportunities.",
      },
      {
        q: "Can the MVP be scaled into a complete software product?",
        a: "Yes. We plan the architecture, codebase, infrastructure, and integrations with future expansion in mind, allowing successful MVPs to grow through structured releases.",
      },
      {
        q: "What happens after the MVP is launched?",
        a: "We monitor product performance, analyse user behaviour, collect feedback, resolve issues, and help prioritize the next features based on evidence rather than assumptions.",
      },
    ],
  },
};

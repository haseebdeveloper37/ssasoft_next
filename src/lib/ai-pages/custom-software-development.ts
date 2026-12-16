import {
  Boxes,
  Building2,
  Cloud,
  CloudCog,
  Code2,
  Layers,
  Lightbulb,
  MousePointerClick,
  Package,
  Plug,
  RefreshCw,
  Rocket,
  Webhook,
  Wrench,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

/** Top-level service page that reuses the AI page layout. */
export const customSoftwareDevelopment: AiPageContent = {
  path: "/services/custom-software-development/",
  meta: {
    title: "Custom Software Development Services | Built to Fit | SSA Soft",
    description:
      "Outgrown off-the-shelf tools? SSA Soft's custom software development services build applications around your workflows and systems. Tell us what you need.",
  },
  hero: {
    title: "Custom Software Development [Services]",
    text: "Build software around your business goals, workflows, users, and growth plans. SSA Soft provides Custom Software Development Services for SMBs, startups, SaaS companies, and enterprises that need reliable software built for real business needs.\n\nAs a custom software development company, SSA Soft helps you plan, design, build, integrate, modernize, and support custom software solutions that improve operations, connect systems, and create better digital experiences.",
    cta: { label: "Plan Your Software", href: "/contact-us/" },
    cards: [
      { label: "Tailored Development", icon: Code2 },
      { label: "Seamless Experience", icon: MousePointerClick },
      { label: "Flexible Architecture", icon: Layers },
      { label: "Future Ready", icon: Rocket },
    ],
  },
  why: {
    kicker: "- Why Custom Software",
    title: "Why [Custom Software Development] Matters",
    paragraphs: [
      "Growth becomes easier to manage when your software connects people, workflows, data, and customer touchpoints in one reliable system. Custom software development helps businesses create applications that match real operations, support faster decisions, improve team productivity, and deliver better digital experiences.",
      "SSA Soft builds custom software solutions that help SMBs and enterprises connect platforms, automate workflows, improve visibility, and scale with confidence.",
    ],
    card: {
      title: "Build Software Designed Around Your Business",
      image: "/images/csd-why-card.webp",
      items: ["Custom Solutions", "Business Automation", "Scalable Architecture", "System Integration"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Custom Software Development Services] We Provide",
    text: "SSA Soft helps businesses create custom software that fits their operations, users, systems, and long-term goals. Our software development services cover planning, design, engineering, integration, modernization, and support.",
    items: [
      {
        title: "Software Development Consulting Services",
        text: "Plan your software requirements, architecture, technology stack, development scope, and roadmap before engineering begins.",
        icon: Lightbulb,
      },
      {
        title: "Enterprise Software Development",
        text: "Build secure business systems for complex workflows, large teams, data management, reporting, and enterprise operations.",
        icon: Building2,
      },
      {
        title: "Software Product Development",
        text: "Turn product ideas into market-ready software with clear features, strong UX, scalable architecture, and long-term growth potential.",
        icon: Package,
      },
      {
        title: "SaaS Development Services",
        text: "Create cloud-based SaaS platforms with user management, subscriptions, dashboards, billing, integrations, and scalable infrastructure.",
        icon: Cloud,
      },
      {
        title: "MVP Development Services",
        text: "Launch a focused first version of your product to validate the idea, collect user feedback, and move toward market faster.",
        icon: Rocket,
      },
      {
        title: "API Development Services",
        text: "Develop secure APIs that connect applications, databases, mobile apps, third-party platforms, and internal business systems.",
        icon: Webhook,
      },
      {
        title: "Software Integration Services",
        text: "Connect CRMs, ERPs, ecommerce platforms, payment systems, databases, dashboards, and custom software into smoother digital workflows.",
        icon: Plug,
      },
      {
        title: "Legacy System Modernization",
        text: "Upgrade outdated software with modern interfaces, stronger performance, cloud migration, integrations, and maintainable architecture.",
        icon: RefreshCw,
      },
      {
        title: "Cloud-Native Application Development",
        text: "Build cloud-ready applications designed for scalability, security, faster deployment, reliable performance, and modern infrastructure.",
        icon: CloudCog,
      },
      {
        title: "Microservices Development Services",
        text: "Develop modular, API-driven systems that are easier to scale, update, maintain, and connect with other software.",
        icon: Boxes,
      },
      {
        title: "Software Maintenance and Support Services",
        text: "Keep your software stable, secure, updated, and aligned with changing business needs through ongoing support and improvements.",
        icon: Wrench,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Custom Software Development Process",
    text: "SSA Soft follows a clear development process that keeps your project focused, organized, and aligned with business goals.",
    center: {
      title: "Our [Custom Software Development] Process",
      text: "SSA Soft follows a clear development process that keeps your project focused, organized, and aligned with business goals.",
    },
    // The live page also has a "Test, Validate, and Improve" step copied from the AI pages; it repeats
    // Quality Assurance and Testing, so it is left out. Six steps spread evenly around the ring.
    steps: [
      {
        title: "Discovery and Requirements",
        text: "We learn your business goals, users, workflows, systems, data needs, technical requirements, and expected outcomes.",
        icon: icon("workflow-1.svg"),
        size: 38,
      },
      {
        title: "Solution Planning",
        text: "We define the software scope, features, user roles, architecture, integrations, timeline, and delivery approach.",
        icon: icon("solution-1.svg"),
        size: 38,
      },
      {
        title: "UI/UX and Architecture Design",
        text: "Our team designs user flows, interfaces, database structure, system architecture, APIs, and core application logic.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
      },
      {
        title: "Agile Development",
        text: "SSA Soft develops the front end, back end, mobile app, APIs, database, integrations, and business logic in structured delivery cycles.",
        icon: icon("mvp-1.svg"),
        size: 29,
      },
      {
        title: "Quality Assurance and Testing",
        text: "We test functionality, performance, usability, security, integrations, APIs, workflows, and user experience before launch.",
        icon: icon("approval-1.svg"),
        size: 36,
      },
      {
        title: "Deployment and Support",
        text: "We deploy the software, support launch, monitor performance, fix issues, and improve the product as your business grows.",
        icon: icon("deployment-1.svg"),
        size: 34,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[Technologies We Use] for [Custom Software Development]",
    text: "SSA Soft chooses the right technology stack based on your software goals, users, budget, integrations, performance needs, and long-term growth.",
    groups: [
      {
        title: "Front-End Technologies",
        cols: 2,
        items: [
          "React",
          "Angular",
          "Next.js",
          "Vue.js",
          "JavaScript",
          "TypeScript",
          "HTML5",
          "CSS3",
          "Modern UI Frameworks",
        ],
      },
      {
        title: "Back-End Technologies",
        cols: 2,
        items: [
          "Node.js",
          "NestJS",
          "Python",
          "Django",
          "Flask",
          "PHP",
          "Laravel",
          "Ruby on Rails",
          ".NET",
          "Java",
          "Secure API Frameworks",
        ],
      },
      {
        title: "Mobile Technologies",
        cols: 2,
        items: [
          "Swift",
          "Kotlin",
          "Flutter",
          "React Native",
          "iOS Development",
          "Android Development",
          "Cross-Platform Mobile App Development",
        ],
      },
      {
        title: "Databases and Data Systems",
        cols: 2,
        items: [
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "SQL Server",
          "Redis",
          "Cloud Databases",
          "Data Pipelines",
          "Business Reporting Systems",
        ],
      },
      {
        title: "Integrations and Platforms",
        cols: 5,
        items: [
          "CRM Systems",
          "ERP Systems",
          "Ecommerce Platforms",
          "Payment Gateways",
          "Accounting Tools",
          "Helpdesk Systems",
          "Analytics Tools",
          "APIs",
          "Custom Business Software",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Custom Software Solutions] Across Industries",
    text: "SSA Soft develops custom software around the workflows, users, data, and operational challenges of each industry. Every solution is tailored to improve efficiency, visibility, collaboration, and customer experience without forcing businesses into rigid off-the-shelf systems.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Develop secure platforms for patient management, billing, scheduling, clinical workflows, reporting, and healthcare system integration.",
        image: industry("healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Create software for customer management, claims, transactions, compliance workflows, reporting, and controlled access to sensitive data.",
        image: industry("finance.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Connect products, inventory, orders, customers, payments, fulfillment, and analytics through custom digital platforms.",
        image: industry("retail.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Improve production planning, quality control, procurement, inventory, maintenance, and supply chain coordination with connected software.",
        image: industry("manufacturing-2.webp"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Manage fleets, routes, shipments, warehouses, documentation, partners, and real-time operational data from one system.",
        image: industry("logistics-2.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Build property platforms, CRM solutions, document workflows, customer portals, reporting dashboards, and transaction management systems.",
        image: industry("real-estate.webp"),
        href: "#",
      },
      {
        title: "Education",
        text: "Support student management, administration, learning operations, communication, assessments, and institutional reporting.",
        image: industry("educations.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Streamline projects, clients, resources, documents, billing, approvals, and performance tracking through purpose-built software.",
        image: industry("professional-services.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft for [Custom Software Development]",
    text: "SSA Soft combines software engineering, business understanding, system integration, and long-term support to build custom software that fits real business operations.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Scalable and Maintainable Architecture",
        text: "Our team plans software with clean architecture, secure APIs, modular structure, performance, and long-term maintainability in mind.",
      },
      {
        title: "Integration-Ready Approach",
        text: "We design software that can connect with your CRM, ERP, ecommerce platform, payment system, database, dashboard, and internal tools.",
      },
      {
        title: "Strong Engineering Team",
        text: "SSA Soft brings experience across web apps, mobile apps, SaaS platforms, dashboards, APIs, cloud systems, integrations, and enterprise software.",
      },
      {
        title: "Business-First Software Development",
        text: "We start with your business goals, users, workflows, data, systems, and expected outcomes.",
      },
      {
        title: "Full-Cycle Development Capability",
        text: "SSA Soft supports your project from consulting, planning, UI/UX, architecture, development, testing, deployment, and support.",
      },
      {
        title: "Custom Solutions for Real Workflows",
        text: "We build custom business software around how your teams work, how your customers interact, and how your systems connect.",
      },
    ],
  },
  cta: {
    title: "Let's Turn Your Software Idea Into a Working System",
    text: "Whether you need a custom application, business portal, SaaS platform, integration, or legacy system upgrade, SSA Soft can help you move from idea to reliable software.",
    button: { label: "Discuss Your Software Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How is custom software different from off-the-shelf software?",
        a: "Custom software is built around your business requirements, users, workflows, data, integrations, and growth plans. Off-the-shelf software is made for general use.",
      },
      {
        q: "Can SSA Soft build custom business software?",
        a: "Yes. SSA Soft builds custom business software such as internal portals, dashboards, workflow systems, customer portals, admin panels, SaaS products, mobile apps, and enterprise platforms.",
      },
      {
        q: "Can custom software connect with existing systems?",
        a: "Yes. Custom software can connect with CRMs, ERPs, ecommerce platforms, payment gateways, databases, accounting tools, dashboards, APIs, and internal business systems.",
      },
      {
        q: "Can SSA Soft modernize legacy software?",
        a: "Yes. SSA Soft helps modernize legacy software through cloud migration, UI improvement, code refactoring, performance optimization, database modernization, and system integration.",
      },
      {
        q: "Can SSA Soft work with startups and enterprises?",
        a: "Yes. SSA Soft supports startups, SMBs, SaaS companies, and enterprises with custom software development, product development, integrations, modernization, cloud applications, and long-term support.",
      },
    ],
  },
};

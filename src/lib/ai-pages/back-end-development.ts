import {
  Cloud,
  Code2,
  Database,
  Gauge,
  Plug,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

/*
 * Content note: the live FAQ is copied from the Software Development Consulting page ("When should we
 * hire a software development consultant?" …). The FAQ below is a DRAFT written from this page's own
 * back-end content and needs review before it replaces the live copy.
 */
export const backEndDevelopment: AiPageContent = {
  path: "/services/web-development/back-end-development/",
  meta: {
    title: "Back-End Development Services | Handle the Load | SSA Soft",
    description:
      "Slow responses or complex server logic? SSA Soft's back-end development services build scalable systems, databases and business logic. Discuss your project.",
  },
  hero: {
    title: "Back End [Development Services]",
    text: "Build the server-side foundation your digital product needs to perform reliably as users, data, and integrations grow. SSA Soft provides back end development services for web applications, SaaS platforms, mobile apps, and business software, covering application logic, APIs, databases, cloud infrastructure, and system integrations. Our backend development services focus on secure architecture, fast data processing, scalability, and maintainability so your product can support changing workloads without unnecessary complexity. Whether you need a new backend solution or modernization of an existing system, we build around your business and technical requirements.",
    cta: { label: "Discuss Your Backend Project", href: "/contact-us/" },
    cards: [
      { label: "Server Solutions", icon: Server },
      { label: "Data Architecture", icon: Database },
      { label: "API Connectivity", icon: Plug },
      { label: "Secure Infrastructure", icon: ShieldCheck },
    ],
  },
  why: {
    kicker: "- Why Backend Development?",
    // The live heading reads "When Your Application Needs More Than Development Working Features";
    // the stray "Development" is removed.
    title: "When [Your Application Needs More Than] Working Features",
    paragraphs: [
      "A reliable backend does more than keep an application running. It manages business logic, data, user requests, APIs, and integrations behind every digital interaction. Our backend development services help businesses build secure, responsive systems that can handle growing workloads without creating avoidable performance bottlenecks or operational complexity over time.",
      "As products evolve, backend architecture must support more users, larger data volumes, new features, and third-party systems without becoming difficult to maintain. SSA Soft develops backend solutions around scalability, security, data integrity, and maintainable architecture, helping applications stay reliable while giving development teams a stronger foundation for future growth.",
    ],
    card: {
      title: "Build Secure & Scalable Back-End Systems",
      image: "/images/be-why-card.webp",
      items: ["API Development", "Database Management", "Server Architecture", "Data Security"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Back End Development Services] We Provide",
    text: "SSA Soft delivers backend solutions for new applications, existing products and businesses modernizing server-side systems.",
    items: [
      {
        title: "Custom Backend Development",
        text: "Build custom server-side systems around your business logic, workflows, data requirements, and application needs with scalability and maintainability built in.",
        icon: Code2,
      },
      {
        title: "Web & Mobile Application Backends",
        text: "Develop reliable backend systems that manage user accounts, application data, permissions, notifications, transactions, and other server-side operations for web and mobile applications.",
        icon: Smartphone,
      },
      {
        title: "API Development & Integration",
        text: "Build and integrate secure APIs that enable reliable data exchange between frontends, mobile apps, third-party platforms, and existing business systems.",
        icon: Plug,
      },
      {
        title: "Database Design & Integration",
        text: "Design and integrate databases around your application's data relationships, query patterns, transaction requirements, and expected growth for reliable storage and retrieval.",
        icon: Database,
      },
      {
        title: "Cloud Backend Development",
        text: "Develop cloud-ready backend solutions designed for scalable computing, storage, deployment, availability, and changing application workloads across modern cloud environments.",
        icon: Cloud,
      },
      {
        title: "Backend Modernization & Refactoring",
        text: "Modernize outdated backend systems by improving architecture, dependencies, application logic, and integrations without automatically replacing components that still serve the business effectively.",
        icon: RefreshCw,
      },
      {
        title: "Backend Performance & Security Optimization",
        text: "Identify backend bottlenecks, inefficient queries, access-control weaknesses, and integration issues to improve application performance, security, stability, and production reliability.",
        icon: Gauge,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our Back End Development Process",
    text: "Our development process connects business requirements with architecture, data, security and production readiness from the beginning.",
    center: {
      title: "Our [Back End Development] Process",
      text: "Connecting business requirements with architecture, data, security and production readiness from the beginning.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery & Requirements Analysis",
        text: "We identify business goals, user needs, technical requirements, integrations, existing systems, and expected workloads to define the right backend development approach.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Architecture & Solution Planning",
        text: "We plan scalable backend architecture, application components, services, databases, APIs, and infrastructure based on performance, security, and future growth requirements.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Database & Data Flow Design",
        text: "We structure databases, data relationships, access patterns, and application data flows to support accurate processing, efficient queries, and long-term scalability.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Backend & API Development",
        text: "Our developers build server-side logic, APIs, authentication, integrations, and backend functionality that securely connects applications, databases, and third-party systems.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Security & Quality Testing",
        text: "We test business logic, APIs, permissions, integrations, error handling, and backend performance to identify security, functionality, and reliability issues before launch.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Deployment & Performance Optimization",
        text: "We deploy the backend to the appropriate environment and optimize application configuration, database performance, infrastructure, and critical server-side processes for production use.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Monitoring, Support & Improvement",
        text: "After deployment, we support monitoring, updates, performance improvements, security maintenance, and backend enhancements as application usage and business requirements evolve.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [Backend Development]",
    text: "The best backend technology is the one that fits the system's requirements and can be supported over its useful life. SSA Soft works with modern backend, database and cloud technologies to build backend solutions around performance, integration and maintainability requirements.",
    // Two rows of two half-width cards.
    groups: [
      {
        title: "Backend Languages & Frameworks",
        cols: 2,
        items: ["Node.js", "Python", "Java", "Ruby", "Django", "Spring Boot", "Ruby on Rails"],
      },
      {
        title: "Databases & Data Storage",
        cols: 2,
        items: ["PostgreSQL", "MySQL", "Microsoft SQL Server", "MongoDB", "Cassandra", "DynamoDB"],
      },
      {
        title: "Cloud & Infrastructure",
        cols: 2,
        items: ["Amazon Web Services", "Microsoft Azure", "Google Cloud Platform", "Docker", "Kubernetes"],
      },
      {
        title: "Backend Engineering",
        cols: 2,
        items: [
          "REST APIs",
          "Authentication & Authorization",
          "SQL and NoSQL Architectures",
          "Microservices Where Appropriate",
          "Containerized Deployments",
          "CI/CD Pipelines",
          "Load Balancing",
          "Caching",
          "Logging and Monitoring",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Our backend development services can support digital products across industries where applications need to manage users, data, transactions, workflows and third-party systems reliably.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    // The live Real Estate card shows the manufacturing image; it uses a real estate image here.
    items: [
      {
        title: "Healthcare",
        text: "Develop backend systems for healthcare applications, portals and operational platforms that require controlled access, structured data workflows and dependable integrations.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Support applications involving accounts, transactions, financial data, permissions, reporting and integration with external financial services.",
        image: industry("si-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Build backend functionality for product catalogs, customer accounts, inventory workflows, orders, payments and integrations across ecommerce ecosystems.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Develop application logic, subscription workflows, multi-user platforms, APIs, dashboards and scalable backend foundations for software products.",
        image: industry("wd-saas.png"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Support property platforms, portals and business applications with listing data, user accounts, search-related workflows and integrations with external systems.",
        image: industry("cna-real-estate.png"),
        href: "#",
      },
      {
        title: "Logistics & Operations",
        text: "Develop backend systems that connect operational data, users, workflows, status updates and external platforms across logistics and business processes.",
        image: industry("rn-logistics.webp"),
        href: "#",
      },
      {
        title: "Education & eLearning",
        text: "Power learning platforms with user management, course data, assessments, reporting, content workflows and administrative functionality.",
        image: industry("wa-education.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft as [Your Backend Development Company?]",
    text: "Choosing the right back end development company means working with a team that understands business requirements, scalable architecture, security, integrations, and long-term maintainability.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Maintainable Backend Systems",
        text: "Clean application logic, structured APIs, and reusable backend components make your system easier to understand, update, optimize, and extend as requirements evolve.",
      },
      {
        title: "Seamless Data & System Integration",
        text: "We connect databases, APIs, frontend applications, and third-party platforms to create reliable data flows across your digital ecosystem.",
      },
      {
        title: "Security Built Into Development",
        text: "We consider authentication, authorization, APIs, data access, validation, and security controls throughout development rather than treating security as a final-stage task.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered technology company with expertise across backend development, custom software, web and mobile applications, AI, cloud infrastructure, QA, and enterprise integrations.",
      },
      {
        title: "Business-First Architecture",
        text: "We design backend systems around your workflows, users, data, and technical requirements instead of adding unnecessary architectural complexity.",
      },
      {
        title: "Scalable Without Overengineering",
        text: "Our backend development services focus on architecture that supports growth while avoiding technologies and infrastructure your application does not actually need.",
      },
    ],
  },
  cta: {
    title: "Ready to Build a Stronger Backend for Your Product?",
    text: "Your users may never see the backend, but they experience its quality every time your application loads data, processes an action, connects to another service or responds under pressure.\n\nWhether you are launching a new application, replacing fragile backend components or preparing an existing product for growth, SSA Soft can help you build around the requirements that actually matter.",
    button: { label: "Discuss Your Backend Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    // DRAFT: see the content note at the top of this file.
    items: [
      {
        q: "What does back end development include?",
        a: "Back end development covers server-side application logic, APIs, databases, authentication and permissions, integrations with other systems, and the infrastructure that runs them in production.",
      },
      {
        q: "Can SSA Soft work on an existing backend?",
        a: "Yes. We first review the codebase, architecture, dependencies, database, integrations and performance before recommending refactoring, modernization or continued development, without replacing components that still serve the business well.",
      },
      {
        q: "Which backend technology should we use?",
        a: "The right choice depends on your application's requirements, existing systems, team skills, performance needs and long-term support. We work with technologies such as Node.js, Python, Java and Ruby and recommend the one that fits your system.",
      },
      {
        q: "Can you build backends for both web and mobile applications?",
        a: "Yes. We develop backend systems and APIs that manage user accounts, data, permissions, notifications and transactions for web applications, mobile apps or both.",
      },
      {
        q: "How do you keep a backend secure and scalable?",
        a: "Security controls such as authentication, authorization, validation and data-access rules are built in throughout development, and the architecture is planned for expected growth without adding infrastructure the application does not need.",
      },
    ],
  },
};

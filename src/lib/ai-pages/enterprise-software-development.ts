import {
  BarChart3,
  Building2,
  Code2,
  Lightbulb,
  Network,
  Plug,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const enterpriseSoftwareDevelopment: AiPageContent = {
  path: "/services/custom-software-development/enterprise-software-development/",
  meta: {
    title: "Enterprise Software Development Services | Run in Sync",
    description:
      "Keep complex operations under control. SSA Soft's enterprise software development services build scalable ERP, CRM and internal systems. Discuss your needs.",
  },
  hero: {
    title: "Enterprise Software [Development Services]",
    text: "Modernize complex operations with secure, scalable software designed around your workflows, users, and data. SSA Soft delivers custom enterprise applications, connected platforms, workflow automation, system integrations, and legacy modernization that help growing and large organizations reduce friction, improve visibility, and support long-term digital growth from discovery and architecture to deployment and ongoing improvement.",
    cta: { label: "Transform Your Operations", href: "/contact-us/" },
    cards: [
      { label: "Enterprise", icon: Building2 },
      { label: "Automation", icon: Zap },
      { label: "Integration", icon: Plug },
      { label: "Scalability", icon: TrendingUp },
    ],
  },
  why: {
    kicker: "- Why Enterprise Software Development",
    // The live heading starts with "Make", which reads as a typo; "Why" matches the other pages.
    title: "Why [Growing Enterprises Need] Better Software",
    paragraphs: [
      "As enterprises grow, operations become more complex. More users, departments, data, and approvals place pressure on systems that were never designed to scale. Disconnected tools, manual handoffs, and limited visibility slow decisions, increase errors, and make everyday work harder, while outdated software becomes a barrier to consistent performance.",
      "SSA Soft develops custom enterprise software that connects workflows, data, and teams within one secure environment. By automating repetitive tasks, improving reporting, and supporting changing requirements, we help organizations replace temporary workarounds with reliable systems built for greater control, scalability, and long-term operational growth.",
    ],
    card: {
      title: "Power Your Enterprise with Scalable Software",
      image: "/images/esd-why-card.webp",
      items: [
        "Custom Enterprise Solutions",
        "Business Process Automation",
        "Legacy System Modernization",
        "Enterprise Integrations",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[End to End Enterprise] Software Services",
    text: "SSA Soft delivers end-to-end enterprise software development services for organizations that need reliable systems built around complex workflows, users, data, and integrations. From planning and modernization to deployment and support, we create connected solutions that improve efficiency, visibility, and operational control.",
    items: [
      {
        title: "Enterprise Software Consulting",
        text: "Turn complex business requirements into a clear software strategy, technical roadmap, and practical delivery plan.",
        icon: Lightbulb,
      },
      {
        title: "Custom Enterprise Software Development",
        text: "Secure, scalable applications designed around your workflows, users, data, and long-term operational goals.",
        icon: Code2,
      },
      {
        title: "Enterprise Application Architecture",
        text: "A reliable technical foundation covering application structure, databases, APIs, security, deployment, and future scalability.",
        icon: Network,
      },
      {
        title: "Enterprise System Integration",
        text: "Connect CRMs, ERPs, databases, cloud platforms, legacy systems, and third-party tools into one coordinated ecosystem.",
        icon: Plug,
      },
      {
        title: "Legacy Software Modernization",
        text: "Revitalize outdated applications through refactoring, migration, redesign, re-platforming, or phased redevelopment with minimal disruption.",
        icon: RefreshCw,
      },
      {
        title: "Enterprise Data and Analytics",
        text: "Transform scattered business data into accessible dashboards, reports, and insights that support faster decision-making.",
        icon: BarChart3,
      },
      {
        title: "Enterprise Software Testing and QA",
        text: "Validate functionality, security, integrations, performance, usability, and scalability before critical software reaches users.",
        icon: ShieldCheck,
      },
      {
        title: "Maintenance and Continuous Improvement",
        text: "Keep enterprise systems reliable through monitoring, updates, optimization, issue resolution, and ongoing feature enhancements.",
        icon: Wrench,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "How We Turn Enterprise Complexity Into Working Software",
    text: "SSA Soft follows a structured enterprise software development process that reduces risk, keeps stakeholders aligned, and moves each project from business requirements to a secure, scalable, and production-ready solution.",
    // The live circle repeats the Software Development Consulting page's title and text; this matches this page.
    center: {
      title: "Our [Enterprise Software Development] Process",
      text: "A structured process that reduces risk, keeps stakeholders aligned, and delivers production-ready software.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Understand the Business Environment",
        text: "Current workflows, users, systems, data sources, operational gaps, and project goals are reviewed to define the real problem before development begins.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Define Requirements and Priorities",
        text: "Business needs are converted into clear features, user roles, integrations, security requirements, and delivery priorities for the first and future releases.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Design the Solution Architecture",
        text: "Application structure, databases, APIs, infrastructure, access controls, and integration points are planned to support performance, security, and long-term scalability.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Shape the User Experience",
        text: "User journeys, interfaces, dashboards, and workflows are designed around the tasks each department, employee, customer, or partner needs to complete.",
        icon: icon("user-experience-design.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Develop and Integrate",
        text: "The application is built in planned stages while connecting required enterprise platforms, databases, legacy systems, cloud services, and third-party tools.",
        icon: icon("integration.svg"),
        size: 38,
        angle: 139,
      },
      {
        title: "Test Real-World Performance",
        text: "Functionality, integrations, permissions, security, usability, data accuracy, scalability, and edge cases are tested across realistic enterprise scenarios.",
        icon: icon("performance.svg"),
        size: 36,
        angle: 188,
      },
      {
        title: "Deploy, Support, and Improve",
        text: "After production deployment, SSA Soft supports onboarding, monitoring, updates, performance improvements, and new capabilities as business requirements continue to evolve.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools",
    title: "[Technologies Built] for [Enterprise Scale]",
    text: "SSA Soft selects technologies around performance, security, integration needs, and long-term maintainability, not trends alone. Each enterprise solution is supported by a technology stack designed to handle complex workflows, growing data, multiple users, and evolving business requirements.",
    // Rows: two half cards | two quarter cards + one half card | two half cards.
    groups: [
      {
        title: "Frontend Technologies",
        cols: 2,
        items: ["React", "Angular", "Vue.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
      },
      {
        title: "Backend Technologies",
        cols: 2,
        items: [".NET", "Java", "Node.js", "Python", "PHP", "Laravel", "Spring Boot", "Django", "FastAPI"],
      },
      {
        title: "Mobile Technologies",
        items: ["Flutter", "React Native", "Swift", "Kotlin"],
      },
      {
        title: "Cloud and Infrastructure",
        items: ["AWS", "Microsoft Azure", "Google Cloud", "Private Cloud"],
      },
      {
        title: "Databases and Data Platforms",
        cols: 2,
        items: ["PostgreSQL", "Microsoft SQL Server", "MySQL", "Oracle", "MongoDB", "Redis", "Elasticsearch"],
      },
      {
        title: "DevOps and Deployment",
        cols: 2,
        items: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Azure DevOps", "CI/CD"],
      },
      {
        title: "APIs and Enterprise Integrations",
        cols: 2,
        items: ["REST", "GraphQL", "SOAP", "Message Queues", "Authentication Systems", "Custom APIs"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Enterprise Software for Complex] Industry Operations",
    text: "SSA Soft develops enterprise software around the workflows, data, compliance needs, and operational challenges of each industry. Every solution is shaped to improve visibility, coordination, automation, and control across departments, locations, customers, and business systems.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Connect patient operations, billing, reporting, documents, staff workflows, and clinical systems within secure enterprise platforms.",
        image: industry("esd-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Support financial operations, claims, compliance, customer management, reporting, and controlled access to sensitive business data.",
        image: industry("ia-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Unify products, orders, customers, payments, inventory, fulfillment, and reporting across stores and digital channels.",
        image: industry("esd-retail.webp"),
        href: "#",
      },
      {
        title: "Manufacturing and Operations",
        text: "Improve production planning, inventory, procurement, quality control, maintenance, and supply chain visibility through connected software.",
        image: industry("esd-manufacturing.png"),
        href: "#",
      },
      {
        title: "Logistics and Transportation",
        text: "Manage fleets, shipments, routes, warehouses, documentation, partners, and real-time operational data from one system.",
        image: industry("esd-logistics.webp"),
        href: "#",
      },
      {
        title: "Education",
        text: "Coordinate student records, administration, learning operations, staff workflows, communication, and institutional reporting.",
        image: industry("education-2.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Bring projects, clients, resources, documents, billing, approvals, and performance reporting into one connected platform.",
        image: industry("esd-professional.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Streamline property operations, customer management, document workflows, internal approvals, reporting, and third-party integrations.",
        image: industry("esd-real-estate.png"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Enterprises Choose [SSA Soft]",
    text: "SSA Soft combines business understanding, software engineering, and long-term technical support to deliver enterprise systems that fit real operations, not generic templates. Every solution is planned around your workflows, users, data, integrations, security requirements, and future growth.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Long-Term Technology Support",
        text: "Ongoing maintenance, modernization, performance improvements, and new capabilities help your software evolve with the business.",
      },
      {
        title: "Transparent Project Delivery",
        text: "Clear milestones, regular reviews, defined priorities, and continuous feedback keep stakeholders informed throughout development.",
      },
      {
        title: "Security Built Into the Solution",
        text: "Role-based access, protected APIs, audit trails, data controls, and secure development practices are considered from the start.",
      },
      {
        title: "Business-First Planning",
        text: "Technology decisions begin with your operational goals, workflows, users, and business priorities.",
      },
      {
        title: "Enterprise-Ready Architecture",
        text: "Applications are structured for performance, scalability, security, maintainability, and long-term expansion.",
      },
      {
        title: "Strong Integration Expertise",
        text: "CRMs, ERPs, databases, legacy systems, cloud platforms, and third-party tools work together within one connected ecosystem.",
      },
    ],
  },
  cta: {
    title: "Build What Your Enterprise Needs Next",
    text: "Disconnected systems, legacy software, and manual workflows should not define how your business grows. SSA Soft helps turn complex requirements into secure, scalable enterprise software that connects teams, data, and operations.\n\nShare your current challenges and priorities, and our team will help map the right path from strategy and architecture to development, integration, and long-term improvement.",
    button: { label: "Shape Your Solution", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What is enterprise software development?",
        a: "It is the process of building secure, scalable software for complex workflows, multiple users, departments, data, and integrations.",
      },
      {
        q: "When does a business need custom enterprise software?",
        a: "When existing tools create delays, manual work, disconnected data, limited reporting, or cannot support business growth.",
      },
      {
        q: "Can SSA Soft modernize existing enterprise software?",
        a: "Yes. SSA Soft can upgrade legacy systems, improve architecture, migrate applications, and connect them with modern platforms.",
      },
      {
        q: "How long does enterprise software development take?",
        a: "Timelines depend on features, integrations, users, security, and data requirements. Complex platforms are usually delivered in phases.",
      },
      {
        q: "How does SSA Soft ensure security and scalability?",
        a: "Security, access control, performance, infrastructure, and future growth are considered from architecture through testing and deployment.",
      },
    ],
  },
};

import {
  ArrowRightLeft,
  ClipboardCheck,
  Cloud,
  CloudUpload,
  Code2,
  Database,
  ListChecks,
  Network,
  Palette,
  Plug,
  RefreshCw,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const legacyApplicationModernization: AiPageContent = {
  path: "/services/custom-software-development/legacy-application-modernization/",
  meta: {
    title: "Legacy Application Modernization Services | Less Risk",
    description:
      "Outdated systems slowing progress? SSA Soft's legacy application modernization services update aging code, architecture and UX. Let's review your options.",
  },
  hero: {
    title: "Legacy Application [Modernization Services]",
    text: "Modernize the applications your business depends on without discarding the data, workflows, and logic that still create value. SSA Soft provides Legacy Application Modernization Services for companies that need better performance, stronger security, modern integrations, and a practical path to cloud adoption. From assessment and strategy to refactoring, migration, testing, and support, every change is planned around business continuity and measurable outcomes.",
    cta: { label: "Talk to a Modernization Expert", href: "/contact-us/" },
    cards: [
      { label: "Migration", icon: ArrowRightLeft },
      { label: "Modernization", icon: RefreshCw },
      { label: "Cloud Upgrade", icon: CloudUpload },
      { label: "Security", icon: ShieldCheck },
    ],
  },
  why: {
    kicker: "- Why Legacy Application Modernization",
    // The live heading reads "Preserve the What Works.Modernize…"; the stray "the" and missing space are fixed.
    title: "Preserve [What Works. Modernize] What Limits Progress.",
    paragraphs: [
      "Legacy applications often contain years of valuable business rules, operational knowledge, customer data, and specialized workflows. The technology may be outdated, but the business value inside the system can still be essential. Replacing everything without careful assessment may introduce unnecessary cost, disruption, and data risk.",
      "Legacy application modernization creates a more practical path forward. Selected components can be retained, integrated, refactored, migrated, rebuilt, or retired according to their condition and business value. This allows companies to improve security, usability, scalability, and maintainability while protecting the processes their teams still depend on.",
    ],
    card: {
      title: "Modernize Legacy Systems Without Disrupting Your Business",
      image: "/images/lam-why-card.webp",
      items: ["Legacy Application Upgrade", "Cloud Migration", "System Re-Engineering", "Modern Architecture"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Legacy Application Modernization Services Built] Around Business Continuity",
    text: "Our legacy software modernization services begin with understanding what the application does for your business today. The right approach is then selected for each component instead of forcing the entire system through one modernization method.",
    items: [
      {
        title: "Legacy Application Assessment and Roadmap",
        text: "Evaluate application architecture, code quality, dependencies, data, security, integrations, infrastructure, user workflows, and maintenance requirements before selecting a modernization strategy.",
        icon: ClipboardCheck,
      },
      {
        title: "Application Reengineering and Code Refactoring",
        text: "Improve difficult or outdated code while preserving important business rules, application behavior, and operational functionality.",
        icon: Code2,
      },
      {
        title: "Application Replatforming",
        text: "Move the application to a modern runtime, database, operating environment, or managed platform with targeted changes to the existing codebase.",
        icon: Server,
      },
      {
        title: "Architecture Modernization",
        text: "Restructure tightly connected applications into more maintainable modules, services, or API-driven components that can evolve independently.",
        icon: Network,
      },
      {
        title: "Cloud Application Modernization",
        text: "Prepare and migrate legacy applications for AWS, Microsoft Azure, Google Cloud, or another suitable cloud environment based on business and technical requirements.",
        icon: Cloud,
      },
      {
        title: "Legacy UI/UX Modernization",
        text: "Replace outdated interfaces with clearer, responsive, and accessible experiences while keeping familiar workflows where they remain valuable to users.",
        icon: Palette,
      },
      {
        title: "API Enablement and System Connectivity",
        text: "Create secure APIs around legacy functionality so modern web applications, mobile apps, cloud services, partners, and internal platforms can use it.",
        icon: Plug,
      },
      {
        title: "Database and Data Modernization",
        text: "Upgrade database technologies, improve data structures, clean and map historical records, and migrate business data with validation and reconciliation controls.",
        icon: Database,
      },
      {
        title: "Security and Access Modernization",
        text: "Strengthen authentication, permissions, encryption, audit trails, dependency management, secure configuration, and application-level data protection.",
        icon: ShieldCheck,
      },
      {
        title: "Legacy Application Testing and Deployment",
        text: "Verify business rules, integrations, data accuracy, performance, security, and user workflows before releasing modernized components into production.",
        icon: ListChecks,
      },
      {
        title: "Application Maintenance and Continuous Modernization",
        text: "Monitor performance, resolve defects, update dependencies, improve features, and modernize additional components as business priorities change.",
        icon: Wrench,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Legacy Application Modernization Process",
    text: "A structured modernization process protects important workflows while introducing technical changes in controlled stages.",
    center: {
      title: "Our [Legacy Application Modernization] Process",
      text: "A structured modernization process protects important workflows while introducing technical changes in controlled stages.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Business and Application Discovery",
        text: "The assessment identifies application users, business workflows, dependencies, data, integrations, operational risks, and the capabilities that must remain available.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Technical Assessment and Dependency Mapping",
        text: "Architecture, code, databases, infrastructure, third-party components, security controls, and system relationships are reviewed to reveal modernization constraints.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Modernization Strategy Selection",
        text: "Each component is evaluated for retention, rehosting, replatforming, refactoring, rearchitecting, rebuilding, replacement, or retirement.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Roadmap and Transition Planning",
        text: "The roadmap defines priorities, delivery stages, data migration, testing, rollback options, user transition, and measures for modernization success.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Engineering and Data Migration",
        text: "Selected application components, interfaces, databases, integrations, infrastructure, and security controls are modernized through planned development cycles.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 139,
      },
      {
        title: "Testing and Controlled Deployment",
        text: "Functional testing, integration testing, data reconciliation, performance checks, security validation, and user acceptance testing prepare the system for release.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 188,
      },
      {
        title: "Monitoring and Continuous Improvement",
        text: "Availability, response time, release frequency, defects, maintenance effort, infrastructure cost, and user feedback guide further modernization decisions.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Used] for [Application Modernization]",
    text: "SSA Soft selects technologies according to the existing application, modernization strategy, integration requirements, security needs, and long-term operating model.",
    // Rows: one full-width card | two half cards | two half cards.
    groups: [
      {
        title: "Modern Application Development",
        cols: 5,
        // The live list repeats "Laravel"; it appears once here.
        items: [
          "React",
          "Next.js",
          "Angular",
          "Vue.js",
          "JavaScript",
          "Laravel",
          "TypeScript",
          "Node.js",
          "NestJS",
          "Python",
          "Django",
          "Flask",
          ".NET",
          "Java",
          "PHP",
        ],
      },
      {
        title: "Cloud and Infrastructure",
        cols: 2,
        items: [
          "AWS",
          "Microsoft Azure",
          "Google Cloud",
          "DigitalOcean",
          "Cloud Databases",
          "Infrastructure Automation",
          "Scalable Hosting Environments",
          "Managed Services",
        ],
      },
      {
        title: "Containers and DevOps",
        cols: 2,
        items: [
          "Docker",
          "Kubernetes",
          "CI/CD Pipelines",
          "Automated Builds",
          "Application Monitoring",
          "Logging",
          "Release Management",
          "Controlled Deployments",
        ],
      },
      {
        title: "Databases and Data Platforms",
        cols: 2,
        items: [
          "PostgreSQL",
          "MySQL",
          "Microsoft SQL Server",
          "MongoDB",
          "Backup Solutions",
          "Redis",
          "Database Migration Tools",
          "Data Pipelines",
          "Reporting Systems",
        ],
      },
      {
        title: "APIs and Integrations",
        cols: 2,
        items: [
          "REST APIs",
          "GraphQL",
          "Webhooks",
          "API Gateways",
          "Custom Business Platforms",
          "Authentication Services",
          "CRM Integrations",
          "ERP Connections",
          "Payment Systems",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Legacy Application Modernization] Across Industries",
    // The live intro opens with an internal editor note ("The same verified industry structure should
    // remain consistent across SSA Soft's service pages."); only the customer-facing sentence is kept.
    text: "The use cases below reflect how modernization applies within each sector.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "SaaS and Technology",
        text: "Modernize subscription platforms, administration tools, customer portals, product architecture, billing connections, and aging software features.",
        image: industry("lam-saas.png"),
        href: "#",
      },
      {
        title: "Healthcare",
        text: "Improve patient, provider, scheduling, reporting, document, billing-support, and administrative applications while preserving essential workflows and data.",
        image: industry("lam-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance and Fintech",
        text: "Modernize onboarding, payment, transaction, reporting, reconciliation, approval, and account-management systems with stronger controls and integrations.",
        image: industry("lam-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Upgrade order, inventory, product, vendor, loyalty, payment, customer, and ecommerce systems for connected digital operations.",
        image: industry("saas-retail.webp"),
        href: "#",
      },
      {
        title: "Logistics and Transportation",
        text: "Improve shipment, dispatch, routing, fleet, warehouse, carrier, delivery, and reporting applications that support daily operations.",
        image: industry("api-logistics.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Modernize property, tenant, document, payment, maintenance, listing, and lead-management applications for better access and coordination.",
        image: industry("lam-real-estate.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Upgrade student records, learning platforms, assessments, scheduling, content delivery, reporting, and administrative systems.",
        image: industry("ia-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Modernize client portals, project systems, billing applications, document workflows, reporting tools, and internal collaboration platforms.",
        image: industry("ia-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft as Your [Legacy Modernization Company]",
    text: "SSA Soft combines software engineering, application assessment, data migration, integration experience, and long-term support to modernize important systems without unnecessary disruption.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, supported by 120+ technology professionals and more than 100 project deployments.",
      },
      {
        title: "Support After the Transition",
        text: "Monitoring, optimization, documentation updates, maintenance, and continued modernization help the application remain dependable after launch.",
      },
      {
        title: "Modernization Beyond the Codebase",
        text: "Architecture, interfaces, databases, infrastructure, integrations, security, documentation, and user adoption are considered together.",
      },
      {
        title: "Selective Modernization Strategy",
        text: "Each component receives the approach that fits its business value and technical condition rather than forcing a complete rebuild.",
      },
      {
        title: "Business Knowledge Comes First",
        text: "Important rules, workflows, data relationships, and operational exceptions are identified before the existing application is changed.",
      },
      {
        title: "Controlled Transition Planning",
        text: "Phased releases, rollback planning, parallel operation, data validation, and user acceptance testing help protect daily business activity.",
      },
    ],
  },
  cta: {
    title: "Modernize Your Critical Application Without Disrupting the Business",
    text: "Your legacy system still supports important data, workflows, and daily operations. SSA Soft helps you identify what to preserve, what to improve, and how to modernize in controlled stages. Get a practical roadmap for stronger security, easier integrations, reliable performance, and long-term maintainability without rushing into an unnecessary full rebuild.",
    button: { label: "Request a Modernization Assessment", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How do I know whether a legacy application should be modernized or replaced?",
        a: "Modernization is usually appropriate when the application still provides valuable business logic or data. Replacement may be better when its functionality no longer fits current operations.",
      },
      {
        q: "Can a legacy application be modernized without stopping business operations?",
        a: "Yes. Phased releases, parallel environments, feature flags, data synchronization, and rollback planning can reduce downtime and operational disruption.",
      },
      {
        q: "What is the difference between rehosting, replatforming, and refactoring?",
        a: "Rehosting moves the application with minimal changes, replatforming upgrades selected technologies, and refactoring improves the existing code or architecture.",
      },
      {
        q: "How is business data protected during modernization?",
        a: "Data is mapped, backed up, cleaned, migrated, reconciled, and validated before the modernized system becomes the primary production environment.",
      },
      {
        q: "Does every legacy application need to move to the cloud?",
        a: "No. Cloud migration is only one option. The right environment depends on security, performance, integration, compliance, cost, and operational requirements.",
      },
    ],
  },
};

import {
  Activity,
  ArrowLeftRight,
  Cloud,
  Lightbulb,
  Network,
  Plug,
  RefreshCw,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const softwareIntegration: AiPageContent = {
  path: "/services/custom-software-development/software-integration/",
  meta: {
    title: "Software Integration Services | Make Systems Talk | SSA Soft",
    description:
      "Your systems should share data, not create silos. SSA Soft's software integration services connect ERP, CRM and other apps. Tell us what needs connecting.",
  },
  hero: {
    title: "Software Integration [Services]",
    text: "SSA Soft provides Software Integration Services that connect custom applications, SaaS platforms, cloud software, and legacy systems through secure, reliable data flows. From CRM and ERP integration to APIs, middleware, and real-time synchronization, every connection is designed to reduce manual handoffs, improve data accuracy, and keep your business workflows moving as your technology grows.",
    cta: { label: "Let's Talk", href: "/contact-us/" },
    // The live cards (Strategy, Architecture, Technology, Transformation) are copied from the
    // Software Development Consulting page; these reflect integration instead.
    cards: [
      { label: "Strategy", icon: Plug },
      { label: "Architecture", icon: RefreshCw },
      { label: "Technology", icon: Network },
      { label: "Transformation", icon: ShieldCheck },
    ],
  },
  why: {
    kicker: "- Why Software Integration",
    title: "When [Separate Systems Need to Support] One Workflow",
    paragraphs: [
      "Modern businesses use different platforms for sales, finance, customer service, inventory, payments, reporting, and operations. Without reliable integration, the same information can be entered several times, updated inconsistently, or remain unavailable to the teams that need it.",
      "Custom software integration creates a controlled flow between these systems. It defines where data originates, how records are matched, when updates occur, and what happens when a connection fails. The result is not simply connected software. It is a more dependable business process supported by consistent information.",
    ],
    // The live card ("Build a Smarter Software Strategy" with consulting items) is copied from the
    // Software Development Consulting page; the image is the same file, the text is integration-specific.
    card: {
      title: "Connect Your Systems Into One Reliable Workflow",
      image: "/images/sdc-why-card.webp",
      items: ["API Integration", "CRM and ERP Integration", "Data Synchronization", "Middleware and iPaaS"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Software Integration Services] for Connected Operations",
    text: "SSA Soft plans and implements software integration solutions around the applications, data, users, and workflows your business already relies on.",
    items: [
      {
        title: "Software Integration Consulting and Architecture",
        text: "Identify the systems, workflows, integration methods, security requirements, data owners, dependencies, and delivery priorities before implementation begins.",
        icon: Lightbulb,
      },
      {
        title: "Custom Application Integration",
        text: "Connect custom web applications, mobile platforms, portals, databases, and internal software through integration logic designed around your operations.",
        icon: Plug,
      },
      {
        title: "API and Third-Party Integration",
        text: "Integrate payment gateways, communication services, analytics tools, identity providers, mapping platforms, and other external software through secure APIs and webhooks.",
        icon: Network,
      },
      {
        title: "CRM, ERP, and Business Platform Integration",
        text: "Connect customer, finance, inventory, HR, ecommerce, support, and operational platforms so records and actions remain aligned across departments.",
        icon: Users,
      },
      {
        title: "Cloud, Hybrid, and Legacy Integration",
        text: "Link cloud applications with on-premises or legacy systems through APIs, middleware, connectors, messaging, and controlled data exchange.",
        icon: Cloud,
      },
      {
        title: "Data Synchronization and Transformation",
        text: "Map fields, standardize formats, match identifiers, validate records, and synchronize data across applications in real time or on a defined schedule.",
        icon: ArrowLeftRight,
      },
      {
        title: "Middleware, iPaaS, and Event-Driven Integration",
        text: "Use middleware, integration platforms, queues, and business events to coordinate communication across complex software environments.",
        icon: Workflow,
      },
      {
        title: "Integration Testing, Monitoring, and Support",
        text: "Test end-to-end workflows, monitor transactions, investigate failures, maintain connectors, and adapt integrations when connected systems change.",
        icon: Activity,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Software Integration Process",
    text: "A reliable integration process addresses workflows, data, security, failures, and long-term ownership—not only technical connectivity.",
    center: {
      title: "Our [Software Integration] Process",
      text: "A reliable integration process addresses workflows, data, security, failures, and long-term ownership—not only technical connectivity.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Workflow and System Discovery",
        text: "Users, departments, applications, manual handoffs, business rules, dependencies, and integration goals establish the complete operating context.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Data Ownership and Source Mapping",
        text: "Each customer, order, invoice, product, payment, or other record is assigned a clear system of record to prevent conflicting updates.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Integration Architecture",
        text: "APIs, webhooks, middleware, queues, files, iPaaS, or database methods are selected according to timing, volume, reliability, and system capabilities.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Data and Failure Design",
        text: "Field mappings, transformations, validation rules, duplicate controls, retries, alerts, reconciliation, and recovery procedures are defined before implementation.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Integration Development",
        text: "Connectors, authentication, routing logic, data transformations, event handlers, and business rules are developed in controlled delivery cycles.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Testing and Phased Rollout",
        text: "Normal workflows, invalid data, duplicate records, unavailable services, performance, security, and recovery scenarios are tested before production release.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Monitoring and Lifecycle Support",
        text: "Transaction status, failures, processing time, API changes, authentication, data discrepancies, and system updates are monitored after launch.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Software Integration Technologies] and [Tools]",
    text: "Technology selection depends on the systems involved, available interfaces, data volume, timing requirements, and long-term maintenance needs.",
    // Three rows of two half-width cards.
    groups: [
      {
        title: "APIs and Communication",
        cols: 2,
        items: [
          "REST",
          "SOAP",
          "GraphQL",
          "gRPC",
          "Webhooks",
          "WebSockets",
          "JSON",
          "XML",
          "Secure File Exchange",
        ],
      },
      {
        title: "Middleware and Integration Platforms",
        cols: 2,
        items: [
          "MuleSoft",
          "Boomi",
          "Workato",
          "Azure Logic Apps",
          "AWS Step Functions",
          "Zapier",
          "Make",
          "Google Cloud Application Integration",
        ],
      },
      {
        title: "Messaging and Events",
        cols: 2,
        items: [
          "Apache Kafka",
          "RabbitMQ",
          "Amazon SQS",
          "EventBridge",
          "Azure Service Bus",
          "Google Pub/Sub",
          "Amazon SNS",
        ],
      },
      {
        title: "Data Integration",
        cols: 2,
        items: [
          "ETL",
          "ELT Pipelines",
          "Database Connectors",
          "Data Mapping",
          "Scheduled Synchronization",
          "Record Reconciliation",
          "Change Data Capture",
        ],
      },
      {
        title: "Security and Identity",
        cols: 2,
        items: [
          "OAuth 2.0",
          "OpenID Connect",
          "API Keys",
          "JSON Web Tokens",
          "Encryption",
          "Secret Management",
          "Audit Logging",
          "Role-Based Access",
        ],
      },
      {
        title: "Monitoring and Support",
        cols: 2,
        items: [
          "Transaction Logs",
          "Queue Monitoring",
          "API Analytics",
          "Error Dashboards",
          "Alerts",
          "Tracing",
          "Application Performance Monitoring",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Software Integration] Across Industries",
    // The live intro opens with an internal editor note ("The industry structure remains consistent with
    // SSA Soft's wider service architecture."); only the customer-facing sentence is kept.
    text: "The examples below are specific to software integration.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Integrate patient, provider, scheduling, prescription, billing-support, reporting, communication, and administrative platforms through controlled workflows.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Connect onboarding, payments, accounts, transaction processing, reconciliation, reporting, risk, and external financial-service platforms.",
        image: industry("si-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Synchronize products, inventory, orders, customers, payments, shipping, marketplaces, loyalty programs, and support systems.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Connect subscriptions, billing, CRM platforms, analytics, helpdesk software, customer applications, identity providers, and partner systems.",
        image: industry("si-saas.png"),
        href: "#",
      },
      {
        title: "Logistics and Transportation",
        text: "Connect dispatch, shipment tracking, route planning, warehouses, fleets, carriers, customer portals, and delivery systems.",
        image: industry("si-logistics.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Integrate property listings, tenant systems, payments, documents, maintenance tools, lead platforms, and external property-data services.",
        image: industry("cna-real-estate.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Connect learning platforms, student records, admissions, assessments, scheduling, payments, communication, and reporting systems.",
        image: industry("wa-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Integrate client portals, project tools, documents, time tracking, billing, accounting, communication, and reporting platforms.",
        image: industry("wa-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft as Your [Software Integration Company?]",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, supported by 120+ technology professionals and more than 100 project deployments.",
      },
      {
        title: "Visibility After Launch",
        text: "Monitoring and transaction logs make it easier to understand what succeeded, what failed, and where attention is required.",
      },
      {
        title: "Security Across Every Connection",
        text: "Authentication, permissions, encryption, secret management, data controls, and audit records are considered throughout implementation.",
      },
      {
        title: "Workflows Before Connectors",
        text: "Integration planning begins with how employees, customers, and systems complete the full business process.",
      },
      {
        title: "Clear Data Ownership",
        text: "Every important record receives a defined source of truth, update direction, matching rule, and synchronization policy.",
      },
      {
        title: "Reliability Beyond Normal Conditions",
        text: "Retries, duplicate prevention, failure queues, alerts, reconciliation, and recovery procedures protect data when systems are unavailable.",
      },
    ],
  },
  cta: {
    title: "Make Your Systems Work as One Business",
    text: "Bring SSA Soft the applications, data, and workflows that need to connect. Our integration experts will identify ownership, map the required information flow, and define a secure path for reliable processing and error recovery. Move from disconnected tools to coordinated operations with custom software integration designed around how your teams, customers, and business systems actually work.",
    button: { label: "Plan Your Integration", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Should our systems exchange data in real time or on a schedule?",
        a: "Real-time integration suits time-sensitive events such as payments and orders. Scheduled synchronization may be more practical for reporting, bulk records, or systems with strict usage limits.",
      },
      {
        q: "How do integrations prevent duplicate or conflicting records?",
        a: "A clear system of record, unique identifiers, matching rules, idempotent processing, and reconciliation checks help prevent duplicate or competing updates.",
      },
      {
        q: "What happens when a connected system is unavailable?",
        a: "Reliable integrations can queue transactions, retry them safely, record the failure, and alert the responsible team without losing the original data.",
      },
      {
        q: "Can software be integrated when no API is available?",
        a: "Yes. Depending on the system, integration may use databases, files, middleware, web automation, custom connectors, or a new API layer.",
      },
      {
        q: "When should a business use middleware or an iPaaS platform?",
        a: "Middleware or iPaaS is useful when several systems, transformations, workflows, and monitoring requirements would make separate point-to-point connections difficult to manage.",
      },
    ],
  },
};

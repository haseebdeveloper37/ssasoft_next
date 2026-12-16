import {
  Activity,
  BookOpen,
  Braces,
  Code2,
  Lightbulb,
  Network,
  Plug,
  RefreshCw,
  Router,
  Server,
  Share2,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const apiDevelopment: AiPageContent = {
  path: "/services/custom-software-development/api-development/",
  meta: {
    title: "API Development Services | Power Your Apps | SSA Soft",
    description:
      "Need an API your applications can rely on? SSA Soft's API development services design and build secure, documented endpoints. Tell us what you're building.",
  },
  hero: {
    title: "API Development [Services]",
    text: "Give every product, platform, and partner a dependable way to access the right data and functionality. SSA Soft provides API Development Services for web, mobile, SaaS, cloud, and enterprise systems. Our team designs secure API contracts, builds reliable endpoints, prepares clear documentation, and supports testing, deployment, versioning, and monitoring. The result is an API developers can adopt quickly, applications can trust in production, and your business can evolve without disrupting existing users.",
    cta: { label: "Discuss Your API Project", href: "/contact-us/" },
    cards: [
      { label: "API Design", icon: Braces },
      { label: "Integration", icon: Plug },
      { label: "Connectivity", icon: Network },
      { label: "Security", icon: ShieldCheck },
    ],
  },
  why: {
    kicker: "- Why API Development",
    title: "Build [Software Connections That] Remain Dependable",
    paragraphs: [
      "APIs give applications, teams, customers, and partners a controlled way to access data and business functionality. Strong API development reduces duplicated logic, supports faster product delivery, and creates reusable connections across web, mobile, SaaS, cloud, and enterprise systems.",
      "The real value comes from reliability over time. Clear contracts, secure access, predictable errors, accurate documentation, and planned versioning allow an API to evolve without breaking dependent applications. That stability supports easier developer adoption, safer integrations, and long-term platform growth.",
    ],
    card: {
      title: "Connect Your Applications with Powerful APIs",
      image: "/images/api-why-card.webp",
      items: ["RESTful API Development", "GraphQL APIs", "Third-Party Integrations", "API Security"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[API Development Services Built for] Long-Term Use",
    text: "Our API Development Services cover the complete lifecycle of an interface, from early strategy and architecture to production monitoring and controlled evolution. Each service helps create APIs that are useful for consumers, reliable for applications, and manageable for the teams responsible for them.",
    items: [
      {
        title: "API Consulting and Strategy",
        text: "Define the API's purpose, consumers, business capabilities, data requirements, security needs, governance model, and implementation roadmap.",
        icon: Lightbulb,
      },
      {
        title: "API Architecture and Contract Design",
        text: "Plan resources, endpoints, schemas, requests, responses, errors, authentication, permissions, versioning, and expected performance before development begins.",
        icon: Network,
      },
      {
        title: "Custom API Development",
        text: "Build custom APIs around specific products, workflows, data models, business rules, users, and operational requirements.",
        icon: Code2,
      },
      {
        title: "REST API Development Services",
        text: "Develop predictable REST APIs for web applications, mobile apps, SaaS products, partner platforms, and enterprise software systems.",
        icon: Server,
      },
      {
        title: "GraphQL and gRPC API Development",
        text: "Use GraphQL for flexible application data access or gRPC for efficient, strongly defined service-to-service communication.",
        icon: Share2,
      },
      {
        title: "Web, Mobile, and SaaS API Development",
        text: "Create backend APIs that manage application data, users, permissions, subscriptions, transactions, notifications, and core product functionality.",
        icon: Smartphone,
      },
      {
        title: "Public, Partner, and Internal APIs",
        text: "Provide controlled access to business capabilities for internal teams, approved partners, customers, or external developers.",
        icon: Users,
      },
      {
        title: "API Gateway and Management",
        text: "Manage authentication, request routing, traffic, rate limits, access policies, logs, usage data, and multiple API services through a controlled gateway.",
        icon: Router,
      },
      {
        title: "API Security and Quality Assurance",
        text: "Test authentication, authorization, business rules, input handling, error behavior, performance, load, integrations, and data protection.",
        icon: ShieldCheck,
      },
      {
        title: "API Documentation and Developer Support",
        text: "Prepare endpoint references, authentication guidance, request examples, response models, error definitions, and practical onboarding resources.",
        icon: BookOpen,
      },
      {
        title: "API Modernization and Versioning",
        text: "Improve outdated APIs, replace fragile endpoints, introduce clear contracts, strengthen security, and manage changes without unnecessary disruption.",
        icon: RefreshCw,
      },
      {
        title: "API Maintenance and Lifecycle Support",
        text: "Monitor availability, latency, failures, usage patterns, security events, documentation accuracy, version adoption, and changing consumer needs.",
        icon: Activity,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our API Development Process",
    text: "The API development process connects business requirements with consumer needs, secure architecture, dependable implementation, and long-term lifecycle management.",
    center: {
      title: "Our [API Development] Process",
      text: "Connecting business requirements with consumer needs, secure architecture, and long-term lifecycle management.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "API Discovery and Consumer Mapping",
        text: "Discovery identifies the products, systems, users, developers, partners, workflows, data, and business capabilities the API must support.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Contract and Architecture Design",
        text: "Endpoints, schemas, request models, responses, error formats, dependencies, performance expectations, and versioning rules are defined before implementation.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Security and Governance Planning",
        text: "Authentication, authorization, access scopes, rate limits, data controls, ownership, documentation standards, and lifecycle policies establish clear operating boundaries.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "API Development",
        text: "Backend logic, endpoints, databases, webhooks, middleware, gateways, and required third-party connections are developed in focused delivery cycles.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Testing and Performance Validation",
        text: "Functional, contract, integration, security, load, performance, and failure testing verify how the API behaves under expected and unexpected conditions.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Documentation and Deployment",
        text: "Accurate API documentation, examples, environment details, and access instructions support adoption before deployment to the production environment.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 188,
      },
      {
        title: "Monitoring and Lifecycle Management",
        text: "Usage, response times, errors, availability, security events, and version adoption guide maintenance, optimization, and future API changes.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[API Technologies] and [Tools]",
    text: "Technology choices depend on the API consumers, data model, performance requirements, existing systems, security needs, and deployment environment.",
    // Three rows of two half-width cards.
    groups: [
      {
        title: "API Styles and Protocols",
        cols: 2,
        items: ["REST", "gRPC", "GraphQL", "SOAP", "Webhooks", "WebSockets", "JSON", "XML", "Protocol Buffers"],
      },
      {
        title: "Backend Development",
        cols: 2,
        items: ["Node.js", "NestJS", "Python", "Django", "Flask", ".NET", "Java", "PHP", "Laravel", "Ruby on Rails"],
      },
      {
        title: "API Specifications and Documentation",
        cols: 2,
        items: [
          "OpenAPI",
          "Swagger",
          "Postman Collections",
          "Endpoint References",
          "Example Requests",
          "Response Models",
          "Integration Guides",
        ],
      },
      {
        title: "Authentication and Access Control",
        cols: 2,
        // The live list also includes "Flask", a backend framework rather than an access-control method.
        items: [
          "OAuth 2.0",
          "OpenID Connect",
          "JSON Web Tokens",
          "API Keys",
          "Role-Based Access",
          "Permission Scopes",
          "Secure Session Management",
        ],
      },
      {
        title: "API Testing",
        cols: 2,
        items: [
          "Postman",
          "Automated Contract Tests",
          "Integration Tests",
          "Load Testing",
          "Performance Testing",
          "Security Checks",
          "CI/CD Validation",
        ],
      },
      {
        title: "Cloud and Deployment",
        cols: 2,
        items: [
          "AWS",
          "Microsoft Azure",
          "Google Cloud",
          "DigitalOcean",
          "Docker",
          "Kubernetes",
          "Cloud Databases",
          "CI/CD Pipelines",
          "Logging",
          "Application Monitoring",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[API Development] Across Industries",
    // The live intro is an internal editor note ("SSA Soft should keep its verified industry structure
    // consistent across service pages…"); this keeps its meaning in customer-facing words.
    text: "API use cases change according to each industry's systems, data, partners, and workflows.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Connect patient, provider, scheduling, prescription, billing, reporting, and administrative applications through controlled data and workflow interfaces.",
        image: industry("ia-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Support payment, transaction, onboarding, account, reconciliation, reporting, risk, and partner workflows through secure APIs.",
        image: industry("spd-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Connect storefronts, inventory, products, orders, payments, shipping, loyalty systems, marketplaces, and customer platforms.",
        image: industry("api-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Develop product APIs for subscriptions, customer accounts, dashboards, partner integrations, webhooks, administration, and public developer access.",
        image: industry("api-saas.png"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Connect property listings, tenant systems, documents, payments, maintenance workflows, lead platforms, and external property services.",
        image: industry("api-real-estate.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Enable shipment tracking, dispatch, routing, warehouse, fleet, carrier, delivery, and partner data exchange.",
        image: industry("api-logistics.webp"),
        href: "#",
      },
      {
        title: "Education",
        text: "Support student records, learning platforms, assessments, scheduling, content delivery, reporting, and administrative systems.",
        image: industry("api-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Connect client portals, project systems, documents, time tracking, billing, communication, reporting, and business applications.",
        image: industry("rpa-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft [as Your API Development Company]",
    text: "SSA Soft combines software engineering, API architecture, security planning, documentation, and lifecycle support to create dependable interfaces for business systems and digital products.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Trusted Technology Partner",
        text: "As a USA-headquartered custom API development company established in 2007, SSA Soft brings 120+ technology professionals and more than 100 project deployments to complex software initiatives.",
      },
      {
        title: "Ownership Beyond Deployment",
        text: "Monitoring, version management, documentation updates, performance improvements, and ongoing support protect API reliability after launch.",
      },
      {
        title: "Integration-Aware Engineering",
        text: "API designs account for existing applications, databases, cloud environments, third-party platforms, and future system connections.",
      },
      {
        title: "Contract-First Thinking",
        text: "Consumer needs, request models, responses, errors, and change rules are clarified before endpoints are implemented.",
      },
      {
        title: "Security Built Into the Design",
        text: "Authentication, authorization, access scopes, input controls, sensitive workflows, and usage limits are considered from the beginning.",
      },
      {
        title: "Developer Experience Matters",
        text: "Predictable structures, useful errors, clear examples, and accurate documentation make APIs easier to understand and adopt.",
      },
    ],
  },
  cta: {
    title: "Give Your Software a Reliable Interface for What Comes Next",
    text: "Ready to make your products, systems, and partner connections easier to extend? Bring SSA Soft the users, applications, data, and workflows your API must support. Our team will define a clear contract, select the right architecture, secure every access path, and create documentation developers can use.\n\nStart with an API designed for dependable production use today and controlled evolution tomorrow, without creating avoidable disruption for existing applications or customers.",
    button: { label: "Let's Talk", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How do I know whether my business needs a custom API?",
        a: "A custom API is useful when existing software cannot securely share data, support new product features, or provide partners and customers with controlled access.",
      },
      {
        q: "Should I choose REST, GraphQL, or gRPC for my API?",
        a: "REST suits most web and mobile products, GraphQL supports flexible data requests, and gRPC works well for fast service-to-service communication. The best choice depends on your consumers and architecture.",
      },
      {
        q: "Can an API be added to legacy software?",
        a: "Yes. A secure API layer can expose selected legacy-system data and functionality without requiring an immediate replacement of the complete application.",
      },
      {
        q: "How can API updates avoid breaking existing applications?",
        a: "Clear versioning, backward-compatible changes, contract testing, deprecation periods, and documented migration guidance help protect current API consumers.",
      },
      {
        q: "What documentation should a custom API include?",
        a: "Useful API documentation explains authentication, endpoints, parameters, request and response examples, error codes, usage limits, version rules, and integration steps.",
      },
    ],
  },
};

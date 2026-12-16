import {
  Cloud,
  Code2,
  CreditCard,
  Layers,
  LineChart,
  Palette,
  Plug,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const saasDevelopment: AiPageContent = {
  path: "/services/custom-software-development/saas-development/",
  meta: {
    title: "SaaS Development Services | Built for Subscribers | SSA Soft",
    description:
      "Planning a SaaS product? SSA Soft's SaaS development services build cloud platforms with multi-tenant access, subscriptions and billing. Share your idea.",
  },
  hero: {
    title: "SaaS Development [Services]",
    text: "Turn your product vision into a secure, scalable SaaS platform built for long-term use and continuous growth. SSA Soft provides SaaS Development Services for startups, software companies, and enterprises: from product strategy and MVP delivery to multi-tenant architecture, subscription billing, integrations, launch, and ongoing product improvement.",
    cta: { label: "Build Your SaaS", href: "/contact-us/" },
    cards: [
      { label: "Cloud", icon: Cloud },
      { label: "Multi-Tenant", icon: Users },
      { label: "Subscriptions", icon: CreditCard },
      { label: "Scalability", icon: TrendingUp },
    ],
  },
  why: {
    kicker: "- Why SaaS Development",
    title: "What [Changes When Your Software Is] Built for Growth?",
    paragraphs: [
      "Businesses outgrow traditional software when updates become slow, access stays limited, and every new customer adds more operational work. SaaS development changes that model by delivering secure software through the cloud, allowing users to access the product anywhere while businesses manage updates, accounts, and performance from one central platform efficiently.",
      "Well-planned SaaS development services support subscription revenue, scalable infrastructure, faster product improvements, and smoother customer onboarding. As demand grows, the platform can handle more users, integrations, and features without frequent rebuilding. This gives businesses greater flexibility, lower maintenance pressure, stronger customer retention, and a clearer path to long-term digital growth.",
    ],
    card: {
      title: "Build Scalable SaaS Products for the Future",
      image: "/images/saas-why-card.png",
      items: ["Multi-Tenant Applications", "Subscription Management", "SaaS Architecture", "Cloud-Based Solutions"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Everything You Need to Build, Launch,] and Scale Your SaaS",
    text: "SSA Soft delivers end-to-end SaaS development services for new ideas, growing products, and legacy platforms. We plan, build, modernize, and scale secure, user-friendly SaaS solutions designed for reliable performance and long-term growth.",
    items: [
      {
        title: "SaaS Product Strategy",
        text: "Define your target audience, product value, pricing model, MVP scope, technical requirements, and launch roadmap for sustainable SaaS growth.",
        icon: Target,
      },
      {
        title: "SaaS MVP Development",
        text: "Build and launch a focused SaaS MVP that validates market demand, attracts early users, and guides future product development.",
        icon: Rocket,
      },
      {
        title: "Custom SaaS Application Development",
        text: "Develop secure web and mobile SaaS applications tailored to your workflows, customer journeys, data, features, and business model.",
        icon: Code2,
      },
      {
        title: "Multi-Tenant SaaS Architecture",
        text: "Create scalable multi-tenant SaaS architecture with secure data separation, user permissions, tenant settings, usage controls, and reporting.",
        icon: Layers,
      },
      {
        title: "SaaS Billing and Subscription Systems",
        text: "Integrate subscription billing, pricing plans, free trials, recurring payments, upgrades, renewals, invoices, refunds, and usage-based pricing.",
        icon: CreditCard,
      },
      {
        title: "SaaS UX/UI Design",
        text: "Design intuitive SaaS interfaces, dashboards, onboarding flows, and navigation that improve product adoption, engagement, productivity, and customer retention.",
        icon: Palette,
      },
      {
        title: "SaaS Integration and API Development",
        text: "Connect your SaaS platform with payment gateways, CRMs, accounting tools, analytics software, cloud services, and third-party applications through secure APIs.",
        icon: Plug,
      },
      {
        title: "SaaS Migration and Modernization",
        text: "Modernize legacy, desktop, or single-tenant software into a scalable cloud-based SaaS platform with improved performance, security, and usability.",
        icon: RefreshCw,
      },
      {
        title: "SaaS Security and Compliance",
        text: "Protect your SaaS product with encryption, secure authentication, role-based access, audit logs, tenant isolation, backups, and compliance-focused development.",
        icon: ShieldCheck,
      },
      {
        title: "SaaS Support and Product Growth",
        text: "Improve your SaaS platform after launch through monitoring, maintenance, cloud optimization, feature development, integration updates, and ongoing technical support.",
        icon: LineChart,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our SaaS Development Process",
    text: "SSA Soft follows a clear, step-by-step SaaS development process that turns product ideas into secure, scalable, and market-ready SaaS products.",
    center: {
      title: "Our [SaaS Development] Process",
      text: "A clear, step-by-step process that turns product ideas into secure, scalable, market-ready SaaS products.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery and Product Alignment",
        text: "We understand your business model, target users, workflows, product goals, technical requirements, and SaaS growth priorities.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "SaaS Strategy and Roadmap",
        text: "We define the MVP scope, feature priorities, pricing model, development phases, technology stack, budget, and launch plan.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "UX/UI Design and Prototyping",
        text: "We design intuitive user journeys, onboarding flows, dashboards, portals, and interactive prototypes focused on adoption and usability.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Architecture and Technical Planning",
        text: "Our team plans multi-tenant architecture, cloud infrastructure, databases, APIs, integrations, security controls, and subscription billing systems.",
        icon: icon("architecture.svg"),
        size: 36,
        angle: 90,
      },
      {
        title: "Agile SaaS Development",
        text: "We build the SaaS application in manageable iterations, delivering core features, admin controls, user management, integrations, and product functionality.",
        icon: icon("saas-dev.svg"),
        size: 38,
        angle: 139,
      },
      {
        title: "Testing and Launch Readiness",
        text: "We test functionality, performance, security, usability, integrations, tenant isolation, and scalability before preparing the platform for launch.",
        icon: icon("search.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Deployment and Product Growth",
        text: "After deployment, we monitor performance, resolve issues, optimize infrastructure, and add improvements based on user feedback and business growth.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[SaaS Technologies] and [Stack]",
    text: "We use modern frontend, backend, cloud, database, DevOps, payment, and identity technologies to build secure and scalable SaaS platforms. Our technology stack is selected around your product requirements, integrations, performance goals, security needs, and long-term growth.",
    // Rows: two half cards | two half cards | four quarter cards.
    groups: [
      {
        title: "Frontend",
        cols: 2,
        items: ["React", "Angular", "Vue.js", "Next.js", "TypeScript", "JavaScript", "Flutter", "React Native"],
      },
      {
        title: "Backend",
        cols: 2,
        items: [".NET", "Java", "Python", "Node.js", "PHP", "Laravel", "Spring Boot", "Django", "FastAPI"],
      },
      {
        title: "Cloud",
        cols: 2,
        items: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "Kubernetes", "Serverless"],
      },
      {
        title: "Databases",
        cols: 2,
        items: ["PostgreSQL", "Microsoft SQL Server", "MySQL", "MongoDB", "Redis", "Elasticsearch"],
      },
      {
        title: "DevOps",
        items: ["GitHub Actions", "Azure DevOps", "Jenkins", "CI/CD"],
      },
      {
        title: "Monitoring",
        items: ["Application Monitoring", "Centralized Logging", "Alerts", "Backups", "Performance Tracking"],
      },
      {
        title: "Payments",
        items: ["Stripe", "Payment APIs"],
      },
      {
        title: "Identity",
        items: ["OAuth", "MFA", "SSO", "RBAC"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Built Around Your Industry,] Ready to Scale With It",
    text: "SSA Soft develops industry-focused SaaS solutions that align with real workflows, user needs, security requirements, and long-term business growth.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Build secure healthcare SaaS platforms for patient management, telehealth, scheduling, billing, clinical workflows, and HIPAA-aligned data handling.",
        image: industry("saas-healthcare.webp"),
        href: "#",
      },
      {
        title: "Fintech",
        text: "Develop scalable fintech SaaS solutions for digital payments, financial reporting, lending, risk management, compliance, and secure transaction processing.",
        image: industry("finance-2.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Create SaaS platforms for inventory management, order processing, customer engagement, subscriptions, analytics, and multichannel ecommerce operations.",
        image: industry("saas-retail.webp"),
        href: "#",
      },
      {
        title: "Travel and Hospitality",
        text: "Create SaaS platforms for reservations, property management, guest communication, payments, pricing, and multi-location hospitality operations.",
        image: industry("saas-travel.webp"),
        href: "#",
      },
      {
        title: "Manufacturing and Operations",
        text: "Develop manufacturing SaaS solutions for production planning, inventory control, equipment monitoring, quality management, and supply chain visibility.",
        image: industry("saas-manufacturing.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Build cloud-based logistics software for fleet management, shipment tracking, route planning, warehouse operations, and real-time delivery visibility.",
        image: industry("saas-logistics.webp"),
        href: "#",
      },
      {
        title: "Education and Training",
        text: "Deliver education SaaS products for online learning, student management, course delivery, assessments, collaboration, and performance tracking.",
        image: industry("saas-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Create SaaS solutions that simplify client management, project delivery, time tracking, billing, document sharing, and team collaboration.",
        image: industry("ia-professional.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Develop real estate SaaS platforms for property listings, tenant management, leasing, maintenance, CRM, payments, and portfolio reporting.",
        image: industry("saas-real-estate.png"),
        href: "#",
      },
      {
        title: "HR and Recruitment",
        text: "Build HR SaaS platforms for recruitment, onboarding, employee records, attendance, payroll, performance management, and workforce analytics.",
        image: industry("saas-hr.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft as Your [SaaS Development Partner]",
    text: "SSA Soft combines product thinking, SaaS engineering, cloud expertise, and long-term technical support to help businesses build platforms that perform today and remain ready for future growth.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Support for Continuous Growth",
        text: "After launch, we improve performance, add features, update integrations, and scale infrastructure as your product and customer base grow.",
      },
      {
        title: "Transparent and Flexible Delivery",
        text: "Clear communication, phased development, and regular progress updates keep your SaaS project aligned with changing priorities.",
      },
      {
        title: "Security Built Into Development",
        text: "We include authentication, role-based access, encryption, tenant isolation, backups, and monitoring throughout the development process.",
      },
      {
        title: "Product-First Approach",
        text: "We align features, user needs, revenue goals, and technical decisions before development begins.",
      },
      {
        title: "SaaS Architecture Expertise",
        text: "Our team designs secure, scalable SaaS architecture for multiple users, subscriptions, integrations, and growing workloads.",
      },
      {
        title: "End-to-End Development",
        text: "From strategy and UX design to development, testing, deployment, and support, one team manages the complete SaaS journey.",
      },
    ],
  },
  cta: {
    title: "Build the SaaS Product Your Market Is Waiting For",
    text: "Turn your vision into a SaaS platform people trust, adopt, and continue using. SSA Soft brings strategy, design, engineering, cloud infrastructure, security, billing, and integrations together to help you launch with confidence, scale without disruption, and build a product that supports recurring revenue and sustainable business growth from the first day.",
    button: { label: "Start Your SaaS Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What is the difference between SaaS and traditional software?",
        a: "SaaS is accessed online and managed through the cloud, while traditional software usually requires installation on individual devices. SaaS platforms support automatic updates, subscriptions, remote access, and easier scaling as users and business needs grow.",
      },
      {
        q: "How much does SaaS development cost?",
        a: "SaaS development costs depend on features, integrations, user roles, design complexity, security needs, and platform scope. An MVP usually costs less than a full-scale SaaS product.",
      },
      {
        q: "Should I build a SaaS MVP or a full product?",
        a: "A SaaS MVP is ideal for validating demand, testing core features, and collecting user feedback with lower initial risk. A full SaaS product is better when requirements, workflows, integrations, and market demand are already clearly defined.",
      },
      {
        q: "How do you build a secure and scalable SaaS platform?",
        a: "A secure SaaS platform uses encryption, authentication, role-based access, tenant isolation, monitoring, backups, and scalable cloud infrastructure. Regular testing also protects performance and customer data.",
      },
      {
        q: "Can existing software be converted into SaaS?",
        a: "Yes. Legacy, desktop, internal, or single-tenant software can be modernized into a cloud-based SaaS platform with multi-tenant architecture, subscription billing, APIs, improved security, and scalable infrastructure.",
      },
    ],
  },
};

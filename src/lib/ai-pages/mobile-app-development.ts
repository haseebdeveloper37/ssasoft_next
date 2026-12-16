import {
  Gauge,
  Layers,
  ListChecks,
  MonitorSmartphone,
  Palette,
  Plug,
  RefreshCw,
  Smartphone,
  TabletSmartphone,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const mobileAppDevelopment: AiPageContent = {
  path: "/services/mobile-app-development/",
  meta: {
    title: "Mobile App Development Services | Every Tap Counts",
    description:
      "Need an app for customers or staff? SSA Soft's mobile app development services combine UX design with iOS, Android and cross-platform builds. Share your idea.",
  },
  hero: {
    title: "Mobile App [Development Services]",
    text: "SSA Soft designs and develops secure, high-performance mobile applications for iOS, Android, and cross-platform environments. From product planning and UX/UI design to backend integration, testing, deployment, and continuous improvement, we create mobile solutions around your users, business workflows, and long-term product goals.",
    cta: { label: "Build Your Mobile App", href: "/contact-us/" },
    cards: [
      { label: "Android Development", icon: Smartphone },
      { label: "iOS Development", icon: TabletSmartphone },
      { label: "Cross-Platform", icon: Layers },
      { label: "App Performance", icon: Gauge },
    ],
  },
  why: {
    kicker: "- Why Mobile App Matters",
    title: "Why [Mobile Apps Matter to Modern] Business Growth",
    paragraphs: [
      "Mobile applications give customers and employees faster access to the tasks they perform most often—from purchasing, booking, and communication to reporting, account management, and field operations. A reliable mobile experience can become a direct channel for service delivery, engagement, and business transactions.",
      "SSA Soft's mobile app development services connect user needs with secure architecture, backend systems, and practical business goals. This helps reduce friction, improve accessibility, extend existing workflows beyond the desktop, and strengthen customer relationships. The value does not come from merely launching an app; it comes from building one people can use confidently and the business can maintain, integrate, and improve over time.",
    ],
    card: {
      title: "Build Powerful Mobile Experiences for Every Platform",
      image: "/images/mad-why-card.webp",
      items: ["Native iOS Development", "Cross-Platform Apps", "Scalable App Solutions"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[End-to-End Mobile App] Development Services",
    text: "We support the complete mobile application lifecycle, from initial product decisions to launch and ongoing improvement. Every solution is shaped around its users, required functionality, platform environment, integrations, security needs, and future roadmap.",
    items: [
      {
        title: "Custom Mobile App Development",
        text: "We build customer-facing, employee, partner, and product-based mobile applications around specific workflows and business requirements instead of relying on fixed templates.",
        icon: Smartphone,
      },
      {
        title: "iOS App Development",
        text: "Our team develops native iOS applications with Swift, platform-appropriate interfaces, secure integrations, and performance designed for Apple devices.",
        icon: TabletSmartphone,
      },
      {
        title: "Android App Development",
        text: "We create Android applications using Kotlin and Java, with functionality designed around diverse devices, screen sizes, operating-system versions, and user environments.",
        icon: MonitorSmartphone,
      },
      {
        title: "Cross-Platform App Development",
        text: "SSA Soft uses Flutter and React Native to develop applications for iOS and Android from a shared codebase when faster delivery and easier maintenance support the product strategy.",
        icon: Layers,
      },
      {
        title: "Mobile UX/UI Design",
        text: "We research user journeys, simplify important tasks, develop wireframes and prototypes, and create interfaces that are clear, consistent, and practical on mobile screens.",
        icon: Palette,
      },
      {
        title: "Backend and API Integration",
        text: "We connect mobile apps with secure backend systems, databases, APIs, payment gateways, CRM platforms, cloud services, and existing business software.",
        icon: Plug,
      },
      {
        title: "Mobile App Testing and Deployment",
        text: "Our QA process covers functionality, usability, device compatibility, performance, integrations, and security before supporting release through the Apple App Store and Google Play.",
        icon: ListChecks,
      },
      {
        title: "App Modernization and Support",
        text: "We improve existing applications through interface redesign, code updates, performance optimization, integration changes, framework upgrades, bug resolution, and planned enhancements.",
        icon: RefreshCw,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Mobile App Development Process",
    text: "Our process keeps business objectives, user experience, engineering, and quality aligned throughout delivery. Each stage creates a clear output before the project moves forward.",
    center: {
      title: "Our [Mobile App Development] Process",
      text: "Our process keeps business objectives, user experience, engineering, and quality aligned throughout delivery. Each stage creates a clear output before the project moves forward.",
    },
    // Same 7-point ring as the AI pages. The live step titles carry "01."–"07." prefixes; the ring
    // shows the order already, so they are left out as on the other pages.
    steps: [
      {
        title: "Discovery and Product Strategy",
        text: "We clarify the app's users, business purpose, core workflows, functionality, constraints, success measures, and initial release priorities.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Requirements and Architecture",
        text: "Our team defines the product scope, platform strategy, backend requirements, integrations, data flows, security considerations, and technical architecture.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "UX/UI Design and Prototyping",
        text: "We map user journeys, create wireframes, design mobile interfaces, and validate important interactions before full development begins.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Mobile and Backend Development",
        text: "Developers build the mobile application, backend services, databases, administrative functions, and required APIs in planned development cycles.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Integration and Security",
        text: "We connect third-party and internal systems while applying appropriate authentication, authorization, data protection, and access controls.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Testing and Release",
        text: "The application is tested across relevant devices and use cases before controlled deployment to the App Store, Google Play, or an enterprise environment.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Monitoring and Product Evolution",
        text: "After launch, we review performance, technical issues, user feedback, analytics, and changing requirements to guide future releases.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind Our] Mobile App Solutions",
    text: "We select technologies according to product requirements, platform capabilities, performance expectations, integrations, team needs, and long-term maintenance—not simply because a framework is popular.",
    // Row 1: two quarter cards + one half card. Row 2: two half cards.
    groups: [
      { title: "Mobile Platforms", cols: 1, items: ["iOS", "Android"] },
      { title: "Cross-Platform Development", cols: 1, items: ["Flutter", "React Native"] },
      { title: "Native Development", cols: 2, items: ["Swift", "Kotlin", "Java"] },
      { title: "Backend and APIs", cols: 2, items: ["Python", "PHP", "Laravel", "REST APIs", "Postman"] },
      { title: "Cloud and Infrastructure", cols: 2, items: ["AWS", "Kubernetes", "CI/CD Environments"] },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Mobile Application Solutions for] Different Business Environments",
    text: "Each industry has different users, workflows, data requirements, integrations, and operating risks. SSA Soft adapts its mobile development approach to the practical context in which the application will be used.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Patient applications, provider tools, appointment workflows, healthcare portals, secure communication, and system integrations.",
        image: industry("healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Mobile banking, payment workflows, financial dashboards, customer onboarding, account management, and transaction-based applications.",
        image: industry("finance.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Mobile shopping, product discovery, loyalty programs, inventory visibility, order management, payments, and customer accounts.",
        image: industry("retail.webp"),
        href: "#",
      },
      {
        title: "Travel and Hospitality",
        text: "Booking, guest services, mobile check-in, itinerary management, loyalty experiences, notifications, and location-based functionality.",
        image: industry("saas-travel.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        // The live card also has a second, leftover paragraph ("Production systems, inventory management,
        // reporting tools, automation, asset tracking, and process integration."); only the first is kept.
        text: "Field applications, production visibility, maintenance workflows, inventory access, asset tracking, and employee tools.",
        image: industry("mad-manufacturing.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Fleet tools, shipment tracking, driver applications, scheduling, routing, delivery confirmation, and operational reporting.",
        image: industry("logistics-2.webp"),
        href: "#",
      },
      {
        title: "Education",
        text: "Learning applications, student portals, assessments, course delivery, communication, and administrative workflows.",
        image: industry("educations.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Client portals, field-service applications, document workflows, scheduling, case management, and internal productivity tools.",
        image: industry("professional-services.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [Mobile App Development]",
    text: "A reliable mobile product requires more than interface design and coding. It needs appropriate platform decisions, dependable backend systems, controlled testing, secure integrations, and a team capable of supporting the product after release.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Quality Beyond Launch",
        text: "SSA Soft supports testing, deployment, issue resolution, framework updates, performance improvements, and product enhancements as user and business needs evolve.",
      },
      {
        title: "Integration-Ready Development",
        text: "We design mobile apps to work with APIs, payment platforms, CRM systems, databases, cloud services, and existing business software rather than operate as isolated products.",
      },
      {
        title: "Complete Application Engineering",
        text: "Mobile developers work with UX/UI designers, backend engineers, QA specialists, cloud professionals, and technical consultants to support the complete application environment.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company with multidisciplinary capabilities across mobile, web, cloud, AI, integrations, quality assurance, and custom software delivery.",
      },
      {
        title: "Product Decisions Before Development",
        text: "We define users, essential tasks, platform requirements, integrations, release priorities, and success measures before unnecessary features increase cost and complexity.",
      },
      {
        title: "Native and Cross-Platform Expertise",
        text: "Our team supports Swift and Kotlin for platform-specific applications and Flutter and React Native where a shared development approach provides stronger business value.",
      },
    ],
  },
  cta: {
    title: "Build a Mobile App Ready for Real Users",
    text: "Whether you are launching a new mobile product, extending an existing business platform, replacing a manual workflow, or improving an outdated application, SSA Soft can help define the right scope, platform, architecture, and release path. Start with a focused discussion about your users, essential features, integrations, and business goals.",
    button: { label: "Start Your Mobile App", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Should we build a native or cross-platform mobile app?",
        a: "Native development may be more suitable when the application needs maximum platform performance, advanced device functionality, or highly platform-specific experiences. Cross-platform development may support faster delivery and shared maintenance. The right decision depends on users, functionality, budget, integrations, and long-term plans.",
      },
      {
        q: "Can SSA Soft connect a mobile app with our existing systems?",
        a: "Yes. We can connect mobile applications with existing APIs, databases, payment gateways, CRM platforms, cloud services, web applications, and other internal or third-party systems after reviewing their technical requirements.",
      },
      {
        q: "Can you improve an application developed by another company?",
        a: "Yes. We begin by reviewing the existing codebase, architecture, integrations, performance, documentation, and known issues before recommending modernization, fixes, or continued development.",
      },
      {
        q: "Do you support App Store and Google Play deployment?",
        a: "Yes. Our delivery process can include build preparation, testing, store requirements, submission support, and resolution of technical issues identified during the review process.",
      },
      {
        q: "What information is needed to estimate a mobile app project?",
        a: "A reliable estimate normally requires the app's purpose, target users, platforms, key features, integrations, design requirements, security needs, administrative functions, and expected release scope.",
      },
      {
        q: "What happens after the mobile app is launched?",
        a: "Post-launch work may include issue resolution, performance monitoring, platform and dependency updates, user-feedback analysis, security improvements, and planned feature releases.",
      },
    ],
  },
};

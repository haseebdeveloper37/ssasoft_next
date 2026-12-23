import {
  Code2,
  Gauge,
  Lightbulb,
  ListChecks,
  Lock,
  Palette,
  Plug,
  RefreshCw,
  Rocket,
  Smartphone,
  SwatchBook,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

/*
 * Content note: on the live page, everything after the first technology group is copied from the
 * Software Development Consulting page (industries, Why Choose, CTA and FAQ all describe consulting).
 * Hero, Why, Services, Process and the "Android Development" technology group are the live Android copy.
 * The industries texts, Why Choose and CTA below are DRAFTS adapted from the iOS App Development
 * page for Android, and need review before they replace the live copy. The FAQ is the approved copy.
 */
export const androidAppDevelopment: AiPageContent = {
  path: "/services/mobile-app-development/android-app-development/",
  meta: {
    title: "Android App Development Services | Device-Ready | SSA Soft",
    description:
      "Planning an Android app? SSA Soft's Android app development services cover native Kotlin engineering, device testing and Google Play release. Discuss your app.",
  },
  hero: {
    title: "Android App [Development Services]",
    text: "SSA Soft designs and develops secure, high-performance Android applications around real users, business workflows and platform requirements. From product planning and adaptive UX/UI to Kotlin development, backend integrations, testing, Google Play deployment and ongoing improvement, we build Android apps designed to perform reliably across supported devices and screen sizes.",
    cta: { label: "Build Your Android App", href: "/contact-us/" },
    cards: [
      { label: "Native Apps", icon: Smartphone },
      { label: "Material UI", icon: SwatchBook },
      { label: "Performance", icon: Gauge },
      { label: "Security", icon: Lock },
    ],
  },
  why: {
    kicker: "- Why Android App Development",
    title: "Why [Purpose-Built Android Development] Matters",
    paragraphs: [
      "Android applications operate across a diverse ecosystem of phones, tablets, foldables, screen sizes, hardware capabilities and operating-system versions. A generic mobile approach can lead to inconsistent layouts, slow performance, device-specific errors and poor user adoption.",
      "SSA Soft's Android app development services combine user-focused design, maintainable architecture, performance engineering, secure integrations and device testing. This helps businesses deliver a consistent experience, reduce avoidable support issues and build an application that can adapt as Android technologies, user expectations and business requirements change.",
    ],
    card: {
      title: "Build Powerful Android Apps for Your Business",
      image: "/images/android-why-card.webp",
      items: [
        "Native Android Development",
        "Custom UI/UX Design",
        "High Performance & Scalability",
        "Secure App Integration",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[End-to-End Android App] Development Services",
    text: "We support the complete Android application lifecycle, from early product decisions to deployment and continuous improvement. Each service is shaped around the app's users, workflows, device requirements, integrations, security needs and future roadmap.",
    items: [
      {
        title: "Android App Strategy and Consulting",
        text: "We define the target users, essential workflows, product scope, Android device requirements, integrations, release priorities and success measures before development begins.",
        icon: Lightbulb,
      },
      {
        title: "Custom Native Android Development",
        text: "SSA Soft develops purpose-built Android applications using Kotlin and Java for customer-facing products, internal operations, enterprise workflows and connected digital services.",
        icon: Code2,
      },
      {
        title: "Android UX/UI and Adaptive Design",
        text: "We create user journeys, wireframes, prototypes and interfaces that remain clear and usable across supported phones, tablets, foldables and screen orientations.",
        icon: Palette,
      },
      {
        title: "Backend and API Integration",
        text: "Our team connects Android applications with databases, cloud services, payment systems, CRM platforms, business software and secure internal or third-party APIs.",
        icon: Plug,
      },
      {
        title: "Android App Testing and Optimization",
        text: "We test functionality, usability, device compatibility, integrations, performance, security and stability to identify issues before users encounter them.",
        icon: ListChecks,
      },
      {
        title: "Google Play Deployment",
        text: "SSA Soft supports application build preparation, release configuration, store submission requirements, testing and controlled publication through Google Play.",
        icon: Rocket,
      },
      {
        title: "Android App Modernization and Support",
        text: "We improve existing applications through code updates, interface redesign, framework upgrades, performance optimization, integration changes, bug resolution and planned feature enhancements.",
        icon: RefreshCw,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Android App Development Process",
    text: "Our structured process aligns product decisions, Android engineering, backend development and quality assurance. Each stage produces a clear output before the project moves forward.",
    center: {
      title: "Our [Android App Development] Process",
      text: "Our structured process aligns product decisions, Android engineering, backend development and quality assurance. Each stage produces a clear output before the project moves forward.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery and Product Strategy",
        text: "We clarify the application's users, business purpose, workflows, essential functionality, device requirements and expected outcomes.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Requirements and Architecture",
        text: "Our team defines the technical scope, application architecture, data flows, backend services, integrations, security requirements and release plan.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "UX/UI Design and Prototyping",
        text: "We map user journeys and create adaptive wireframes, interface designs and interactive prototypes for early validation.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Android and Backend Development",
        text: "Developers build the Android application, backend components, databases, APIs and administrative functionality in planned development cycles.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Integration and Security",
        text: "We connect internal and third-party systems while applying appropriate authentication, permissions, data protection and secure communication controls.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Device Testing and Google Play Release",
        text: "The app is tested across relevant screen sizes, devices and Android versions before controlled deployment through Google Play or an enterprise environment.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Monitoring and Product Improvement",
        text: "After launch, we review performance, crashes, user feedback, technical issues and changing requirements to guide future releases.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [Android Applications]",
    text: "We select the Android and backend technology stack according to app functionality, device requirements, integrations, security, performance and long-term maintenance needs. The final technology stack is confirmed after the complete product and technical requirements have been assessed.",
    // The live page has only this group; the other headings after it are empty leftovers from the
    // Software Development Consulting page, so they are not shown.
    groups: [{ title: "Android Development", cols: 4, items: ["Kotlin", "Java", "Android SDK", "Android Studio"] }],
  },
  industries: {
    kicker: "- Industries",
    title: "[Android Application Solutions for] Different Business Environments",
    text: "Every industry has different users, workflows, data requirements and operational risks. SSA Soft adapts its Android development approach to the practical context in which the application will be used.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    // Industry list and images follow the live page; the texts are drafted for Android (see note above).
    items: [
      {
        title: "Healthcare",
        text: "Patient applications, provider tools, appointment workflows, secure communication, care coordination and connected healthcare systems.",
        image: industry("healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Account management, customer onboarding, payment workflows, financial dashboards and transaction-focused Android applications.",
        image: industry("finance.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Mobile shopping, product discovery, customer accounts, loyalty programs, payments, inventory visibility and order management.",
        image: industry("retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Android companion apps for subscription platforms, customer accounts, dashboards, notifications and core product features.",
        image: industry("mvp-saas.png"),
        href: "#",
      },
      {
        title: "Manufacturing and Operations",
        text: "Field applications, rugged-device workflows, asset tracking, production visibility, inventory access and maintenance tools.",
        image: industry("saas-manufacturing.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Shipment tracking, driver tools, fleet operations, scheduling, delivery confirmation and operational reporting.",
        image: industry("logistics-2.webp"),
        href: "#",
      },
      {
        title: "Education and Training",
        text: "Learning applications, student portals, assessments, course access, communication and administrative workflows.",
        image: industry("educations.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Client portals, scheduling, document workflows, field-service tools, case management and internal productivity applications.",
        image: industry("professional-services.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [Android App Development]",
    text: "A dependable Android product requires more than writing Kotlin code. It needs clear product decisions, adaptive design, secure backend systems, device testing and continued support after release.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Quality Beyond Google Play Release",
        text: "SSA Soft supports testing, release preparation, issue resolution, framework updates, performance improvements and planned product enhancements after launch.",
      },
      {
        title: "Complete Application Development",
        text: "Android engineers work with UX/UI designers, backend developers, QA specialists, cloud professionals and technical consultants to support the complete application environment.",
      },
      {
        title: "Designed for the Android Ecosystem",
        text: "We create adaptive interfaces that stay clear and usable across the phones, tablets, foldables, screen sizes and Android versions your users rely on.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, supported by 120+ technology professionals and more than 100 project deployments.",
      },
      {
        title: "Android-Specific Product Planning",
        text: "We define the users, primary tasks, device requirements, integrations and release scope before unnecessary functionality increases cost and complexity.",
      },
      {
        title: "Native Android Engineering",
        text: "Our team uses Kotlin, Java and the Android SDK to build applications aligned with native performance, security and platform requirements.",
      },
    ],
  },
  cta: {
    title: "Turn Your Android App Idea Into a Product People Can Rely On",
    text: "Whether you are launching a new Android application, building a tool for field teams, extending an existing platform or improving an outdated app, SSA Soft can help define the right scope, user experience, architecture and release path. Start with a focused discussion about your users, core features, integrations and business goals.",
    button: { label: "Start Your Android App", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What information is required to estimate an Android app?",
        a: "A reliable estimate normally requires the app’s purpose, target users, required features, device support, backend functionality, integrations, design requirements, security needs and expected release scope.",
      },
      {
        q: "Should an Android application be developed with Kotlin or Java?",
        a: "Kotlin is widely used for modern Android development, while Java may remain appropriate for existing applications or particular technical environments. The decision depends on the current codebase, project requirements, team capabilities and long-term maintenance plan.",
      },
      {
        q: "Can SSA Soft improve an Android app developed by another company?",
        a: "Yes. We first assess the existing codebase, architecture, dependencies, integrations, performance, documentation and known issues before recommending modernization or continued development.",
      },
      {
        q: "How do you support different Android devices and screen sizes?",
        a: "We define supported devices and Android versions, design adaptive interfaces and test relevant screen sizes, orientations and hardware environments according to the target user base.",
      },
      {
        q: "Can an Android app connect with our existing software?",
        a: "Yes. SSA Soft can connect Android applications with APIs, databases, payment services, CRM platforms, cloud systems and other internal or third-party software after reviewing their technical requirements.",
      },
      {
        q: "Do you support Google Play deployment and post-launch updates?",
        a: "Yes. Our services can include release preparation, Google Play submission support, technical issue resolution, dependency updates, performance improvements and planned feature releases.",
      },
    ],
  },
};

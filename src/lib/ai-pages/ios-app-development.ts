import {
  Code2,
  Lightbulb,
  ListChecks,
  Lock,
  MousePointerClick,
  Palette,
  Plug,
  RefreshCw,
  Smartphone,
  Tablet,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const iosAppDevelopment: AiPageContent = {
  path: "/services/mobile-app-development/ios-app-development/",
  meta: {
    title: "iOS App Development Services | Native by Design | SSA Soft",
    description:
      "Planning an iPhone or iPad app? SSA Soft's iOS app development services combine native Swift engineering, intuitive UX and testing. Let's scope your project.",
  },
  hero: {
    title: "iOS App Development [Services]",
    text: "SSA Soft designs and develops secure, intuitive iOS applications for iPhone and iPad. From product strategy and UX/UI design to Swift development, backend integration, testing, App Store preparation and ongoing improvement, we build iOS solutions around real user tasks, business workflows and long-term product requirements.",
    cta: { label: "Build Your iOS App", href: "/contact-us/" },
    cards: [
      { label: "Native iOS", icon: Smartphone },
      { label: "Swift Development", icon: Code2 },
      { label: "User Experience", icon: MousePointerClick },
      { label: "Security", icon: Lock },
    ],
  },
  why: {
    kicker: "- Why iOS App",
    title: "Why [Purpose-Built iOS Development] Matters",
    paragraphs: [
      "An iOS application can become a direct channel through which customers purchase, communicate, manage accounts and access services, while employees use it to complete important business tasks from anywhere.",
      "To deliver that value, the app must do more than function on an Apple device. It must provide familiar navigation, responsive performance, secure data handling and an experience suited to iPhone and iPad usage. SSA Soft's iOS app development services connect these platform expectations with your business systems and product goals, helping create an application users can understand, trust and continue using.",
    ],
    card: {
      title: "Create Seamless iOS Experiences Your Users Love",
      image: "/images/ios-why-card.webp",
      items: ["Native iOS Development", "Swift App Development", "Intuitive UI/UX", "Secure & High Performance"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[End-to-End iOS App] Development Services",
    text: "We support the complete iOS application lifecycle, from early product decisions to App Store release and ongoing improvement. Each service is aligned with the app's users, device requirements, integrations, security needs and future roadmap.",
    items: [
      {
        title: "iOS App Strategy and Consulting",
        text: "We define target users, important workflows, essential features, device requirements, integrations, release priorities and measurable product objectives before development begins.",
        icon: Lightbulb,
      },
      {
        title: "Custom iPhone App Development",
        text: "SSA Soft develops native iPhone applications for customer services, digital products, internal operations and business-specific mobile workflows.",
        icon: Smartphone,
      },
      {
        title: "iPad Application Development",
        text: "We build iPad applications for larger-screen experiences such as field operations, healthcare workflows, sales tools, dashboards, education and content-rich platforms.",
        icon: Tablet,
      },
      {
        title: "iOS UX/UI Design and Prototyping",
        text: "Our designers create user journeys, wireframes, prototypes and interfaces that follow familiar Apple interaction patterns while supporting your brand and product requirements.",
        icon: Palette,
      },
      {
        title: "Backend and API Integration",
        text: "We connect iOS apps with databases, APIs, cloud platforms, payment services, CRM systems and existing business software through secure data flows.",
        icon: Plug,
      },
      {
        title: "iOS Testing and App Store Deployment",
        text: "Our team tests functionality, usability, performance, security, integrations and supported devices before assisting with App Store preparation and submission.",
        icon: ListChecks,
      },
      {
        title: "iOS App Modernization and Support",
        text: "We improve existing applications through code updates, interface redesign, performance optimization, framework upgrades, integration changes, bug resolution and planned enhancements.",
        icon: RefreshCw,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "iOS App Development Process",
    text: "Our process aligns business objectives, user experience, native iOS engineering and quality assurance. Each stage creates a clear output before the application moves forward.",
    center: {
      title: "Our [iOS App Development] Process",
      text: "Our process aligns business objectives, user experience, native iOS engineering and quality assurance. Each stage creates a clear output before the app moves forward.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery and Product Strategy",
        text: "We clarify the app's users, business purpose, core workflows, functionality, device requirements and expected outcomes.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Requirements and Architecture",
        text: "Our team defines the technical scope, application architecture, backend services, integrations, data flows, privacy requirements and release plan.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "UX/UI Design and Prototyping",
        text: "We map user journeys and create interface designs and interactive prototypes that feel natural across the intended Apple devices.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "iOS and Backend Development",
        text: "Developers build the native iOS application, backend components, APIs, databases and administrative functionality in planned delivery cycles.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Integration and Data Protection",
        text: "We connect internal and third-party services while implementing suitable authentication, permissions, secure communication and data-handling controls.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Testing and App Store Preparation",
        text: "The application is tested across relevant devices and use cases before release builds, metadata and submission requirements are prepared.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Monitoring and Product Improvement",
        text: "After launch, we review crashes, performance, user feedback, technical issues and evolving requirements to guide future releases.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [iOS Applications]",
    text: "We select the technology stack according to the application's functionality, Apple-device requirements, integrations, performance expectations and long-term maintenance needs.",
    // Two rows of half-width cards, then one full-width card with its four items on a single row.
    groups: [
      {
        // The live group has no heading; this title describes its items.
        title: "Native iOS Development",
        cols: 2,
        items: ["Swift", "SwiftUI", "UIKit", "Objective-C for Existing Applications"],
      },
      {
        title: "Apple Development Tools",
        cols: 2,
        items: ["Xcode", "XCTest", "Instruments", "Apple Simulator"],
      },
      { title: "Backend Development", cols: 2, items: ["Java", "Python", "PHP", "Laravel"] },
      {
        title: "APIs and Integrations",
        cols: 2,
        items: ["REST APIs", "Postman", "Payment Gateways", "CRM and Business-System Integrations"],
      },
      {
        title: "Cloud and Infrastructure",
        cols: 4,
        items: ["AWS", "Kubernetes", "CI/CD Environments", "Cloud-Hosted Backend Services"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[iOS Application Solutions for] Different Business Environments",
    text: "Every industry has different users, workflows, data requirements and operational risks. SSA Soft adapts its iOS development approach to the practical context in which the application will be used.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    // The live Travel card shows a SaaS/cloud image; it uses the travel image here.
    items: [
      {
        title: "Healthcare",
        text: "Patient applications, provider tools, appointment workflows, secure communication, care coordination and connected healthcare systems.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Account management, customer onboarding, payment workflows, financial dashboards and transaction-focused iOS applications.",
        image: industry("si-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Mobile shopping, product discovery, customer accounts, loyalty programs, payments, inventory visibility and order management.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "Travel and Hospitality",
        text: "Booking, mobile check-in, guest services, itinerary management, notifications and location-aware experiences.",
        image: industry("saas-travel.webp"),
        href: "#",
      },
      {
        title: "Manufacturing and Operations",
        text: "Field applications, asset tracking, production visibility, inventory access, maintenance workflows and employee tools.",
        image: industry("rn-manufacturing.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Shipment tracking, driver tools, fleet operations, scheduling, delivery confirmation and operational reporting.",
        image: industry("rn-logistics.webp"),
        href: "#",
      },
      {
        title: "Education and Training",
        text: "Learning applications, student portals, assessments, course access, communication and administrative workflows.",
        image: industry("wa-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Client portals, scheduling, document workflows, field-service tools, case management and internal productivity applications.",
        image: industry("wa-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [iOS App Development]",
    text: "A dependable iOS product requires more than writing Swift code. It needs clear product decisions, platform-aware design, secure backend systems, controlled testing and continued support after release.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Quality Beyond App Store Release",
        text: "SSA Soft supports testing, release preparation, issue resolution, framework updates, performance improvements and planned product enhancements after launch.",
      },
      {
        title: "Complete Application Development",
        text: "iOS engineers work with UX/UI designers, backend developers, QA specialists, cloud professionals and technical consultants to support the complete application environment.",
      },
      {
        title: "Interfaces Designed for Apple Users",
        text: "We create experiences around familiar iOS navigation, clear visual hierarchy, accessibility and the ways people naturally interact with iPhone and iPad.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company providing mobile, web, cloud, AI, integration and custom software capabilities from its Northville, Michigan headquarters.",
      },
      {
        title: "iOS-Specific Product Planning",
        text: "We define the users, primary tasks, Apple-device requirements, integrations and release scope before unnecessary functionality increases cost and complexity.",
      },
      {
        title: "Native iOS Engineering",
        text: "Our team uses Swift and Apple development technologies to build applications aligned with native performance and platform requirements.",
      },
    ],
  },
  cta: {
    title: "Turn Your iOS App Idea Into a Product People Can Trust",
    text: "Whether you are launching a new iPhone application, developing an iPad business tool, extending an existing platform or improving an outdated app, SSA Soft can help define the right scope, user experience, architecture and release path. Start with a focused discussion about your users, core features, integrations and business goals.",
    button: { label: "Start Your iOS App", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Should we build a native iOS application or use a cross-platform framework?",
        a: "Native iOS development may be more appropriate when the product requires platform-specific performance, advanced Apple capabilities or a highly tailored iOS experience. Cross-platform development may be suitable when shared development across iOS and Android is a higher priority. The decision depends on functionality, users, budget and long-term plans.",
      },
      {
        q: "Can SSA Soft develop applications for both iPhone and iPad?",
        a: "Yes. The interface and functionality can be planned for iPhone, iPad or both, depending on the target users, workflows, screen requirements and supported devices.",
      },
      {
        q: "Can you improve an iOS app developed by another company?",
        a: "Yes. We first assess the existing codebase, architecture, dependencies, interfaces, integrations, performance and known issues before recommending modernization or continued development.",
      },
      {
        q: "Can an iOS application connect with our existing software?",
        a: "Yes. SSA Soft can connect iOS applications with APIs, databases, cloud platforms, payment systems, CRM software and other internal or third-party services.",
      },
      {
        q: "Do you support App Store submission?",
        a: "Yes. Our services can include testing, release-build preparation, required technical configuration and support during the App Store submission process.",
      },
      {
        q: "What happens after the iOS application is launched?",
        a: "Post-launch work may include bug resolution, performance monitoring, iOS compatibility updates, security improvements, user-feedback analysis and planned feature releases.",
      },
    ],
  },
};

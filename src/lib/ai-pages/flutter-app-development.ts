import {
  Code2,
  Layers,
  Lightbulb,
  ListChecks,
  Palette,
  Plug,
  RefreshCw,
  Rocket,
  Smartphone,
  TrendingUp,
  Wrench,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const flutterAppDevelopment: AiPageContent = {
  path: "/services/mobile-app-development/flutter-app-development/",
  meta: {
    title: "Flutter App Development Services | Distinctive UI | SSA Soft",
    description:
      "Bring your brand to iOS and Android with tailored interfaces. SSA Soft's Flutter app development services use Dart for consistent design. Let's shape your app.",
  },
  hero: {
    title: "Flutter App Development Services for [Consistent Cross-Platform Products]",
    text: "SSA Soft designs and develops secure, high-performing Flutter applications for iOS and Android from a shared product foundation. From strategy and UX/UI design to Dart development, backend integration, cross-platform testing, app-store deployment and continued improvement, we build Flutter solutions around real users, business workflows and long-term maintenance needs.",
    cta: { label: "Build With Flutter", href: "/contact-us/" },
    cards: [
      { label: "Cross-Platform", icon: Layers },
      { label: "Single Codebase", icon: Code2 },
      { label: "Fast Development", icon: Rocket },
      { label: "Scalability", icon: TrendingUp },
    ],
  },
  why: {
    kicker: "- Why Flutter Development Matters",
    title: "Why [Flutter Matters for Cross-Platform] Product Delivery",
    paragraphs: [
      "Businesses often need to deliver the same product across iOS and Android without managing separate feature roadmaps, development cycles and codebases. Flutter can centralize much of this work, making product updates, testing and long-term maintenance easier to coordinate.",
      "However, a shared codebase does not automatically guarantee a successful application. Architecture, package selection, native integrations, platform behaviour and device testing still require careful engineering. SSA Soft uses Flutter when its cross-platform advantages fit the product—not simply because one framework appears faster or less expensive. This creates a maintainable foundation without compromising important user or business requirements.",
    ],
    card: {
      title: "Build Cross-Platform Apps Faster with Flutter",
      image: "/images/flutter-why-card.webp",
      items: ["Cross-Platform Development", "Custom UI & Animations", "Scalable App Architecture"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "End-to-End [Flutter App Development] Services",
    text: "We support the complete Flutter application lifecycle, from determining whether the framework suits the product to deployment and continued improvement. Every service is shaped around users, platforms, integrations, performance requirements and the future roadmap.",
    items: [
      {
        title: "Flutter App Consulting and Architecture",
        text: "We evaluate product requirements, target platforms, native dependencies, backend systems and future plans before defining the appropriate Flutter architecture and delivery approach.",
        icon: Lightbulb,
      },
      {
        title: "Custom Flutter App Development",
        text: "SSA Soft builds customer-facing, enterprise and internal mobile applications using Flutter and Dart, with functionality designed around specific business workflows.",
        icon: Smartphone,
      },
      {
        title: "Flutter UX/UI Design",
        text: "We create user journeys, wireframes, prototypes and responsive interfaces that maintain brand consistency while respecting relevant iOS and Android interaction patterns.",
        icon: Palette,
      },
      {
        title: "Backend and API Integration",
        text: "Our team connects Flutter applications with APIs, databases, payment services, cloud platforms, CRM systems and existing business software through secure data flows.",
        icon: Plug,
      },
      {
        title: "Flutter Migration and Add-to-App",
        text: "We assess existing native or cross-platform applications and plan controlled migration, module integration or modernization without treating a complete rebuild as the only option.",
        icon: RefreshCw,
      },
      {
        title: "Flutter App Testing and Optimization",
        text: "We test functionality, layouts, integrations, performance, security and compatibility across relevant operating systems, devices, screen sizes and user scenarios.",
        icon: ListChecks,
      },
      {
        title: "Deployment, Maintenance and Support",
        text: "SSA Soft supports App Store and Google Play preparation, release management, issue resolution, dependency updates, performance improvements and planned feature releases.",
        icon: Wrench,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Flutter App Development Process",
    text: "Our process aligns product strategy, shared architecture, platform requirements and quality assurance. Each stage creates a clear output before the application moves forward.",
    center: {
      title: "Flutter App [Development] Process",
      text: "Our process aligns product strategy, shared architecture, platform requirements and quality assurance.",
    },
    // Same 7-point ring as the AI pages, with this page's live icons. The live step titles carry
    // "01."–"07." prefixes; the ring shows the order already, so they are left out.
    steps: [
      {
        title: "Product Discovery and Flutter Assessment",
        text: "We clarify users, business goals, workflows, functionality and platform requirements while determining whether Flutter is appropriate for the product.",
        icon: icon("decision-maker.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Requirements and Platform Planning",
        text: "Our team defines the release scope, iOS and Android considerations, integrations, backend requirements, native dependencies and success measures.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Architecture and UX/UI Design",
        text: "We establish application structure, data flows, state-management requirements and a reusable interface system before full development begins.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Flutter and Backend Development",
        text: "Developers build the application, backend services, databases, APIs and administrative functions in controlled delivery cycles.",
        icon: icon("evaluation.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Native Integration and Security",
        text: "We connect device capabilities and external services while applying suitable authentication, permissions, secure communication and data-protection controls.",
        icon: icon("architecture.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Cross-Platform Testing and Release",
        text: "The application is tested across relevant platforms, devices and operating-system versions before App Store and Google Play deployment.",
        icon: icon("roadmap.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Monitoring and Product Evolution",
        text: "After launch, we review crashes, performance, user feedback, technical issues and business requirements to guide future improvements.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [Flutter Applications]",
    text: "We select architecture, packages and supporting technologies according to product requirements, integrations, performance, security and maintainability—not merely framework popularity.",
    // Two rows of half-width cards, then one full-width card with its four items on a single row.
    groups: [
      {
        title: "Flutter Development",
        cols: 2,
        items: ["Flutter", "Dart", "Flutter SDK", "Material and Cupertino Components"],
      },
      {
        title: "Application Architecture",
        cols: 2,
        items: ["Modular Architecture", "State-Management Patterns", "Reusable Components", "Platform Channels"],
      },
      { title: "Backend and APIs", cols: 2, items: ["Java", "Python", "PHP", "Laravel", "REST APIs", "Postman"] },
      {
        title: "Development and Quality Tools",
        cols: 2,
        items: ["Android Studio", "Xcode", "Flutter DevTools", "Git", "Automated and Integration Testing"],
      },
      {
        title: "Cloud and Infrastructure",
        cols: 4,
        items: ["AWS", "Firebase", "Kubernetes", "CI/CD Environments"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Flutter Applications] for Different Business Environments",
    text: "Different industries have distinct workflows, integrations, data requirements and user expectations. SSA Soft adapts its Flutter development approach to the environment in which the product will operate.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    // Live images are mismatched: Logistics shows a SaaS/cloud image, Education shows the warehouse
    // image and Travel shows the education image. Each industry gets a matching image here.
    items: [
      {
        title: "Healthcare",
        text: "Patient applications, appointment workflows, provider tools, secure communication and connected healthcare services.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Account management, onboarding, payment workflows, dashboards and transaction-focused mobile applications.",
        image: industry("si-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Mobile shopping, customer accounts, loyalty programs, inventory visibility, payments and order management.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "Logistics and Transportation",
        text: "Driver applications, shipment tracking, scheduling, routing, delivery confirmation and fleet operations.",
        image: industry("rn-logistics.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Field tools, equipment workflows, inventory access, asset tracking and operational reporting.",
        image: industry("rn-manufacturing.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Learning applications, assessments, course access, student communication and administration tools.",
        image: industry("wa-education.webp"),
        href: "#",
      },
      {
        title: "Travel and Hospitality",
        text: "Booking, mobile check-in, guest services, itineraries, notifications and location-aware functionality.",
        image: industry("saas-travel.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Client portals, field-service tools, scheduling, document workflows and internal productivity applications.",
        image: industry("wa-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [Flutter App Development]",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Controlled Testing and Release",
        text: "We validate the application across supported platforms and devices before release and provide continued support as dependencies and requirements evolve.",
      },
      {
        title: "Complete Application Capability",
        text: "Flutter developers work with UX/UI designers, backend engineers, QA specialists, cloud professionals and technical consultants throughout delivery.",
      },
      {
        title: "Maintainable Flutter Engineering",
        text: "Our team structures application components, state, data flows and integrations to support controlled updates rather than short-term development speed alone.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, supported by 120+ technology professionals and more than 100 project deployments.",
      },
      {
        title: "Framework Fit Before Framework Preference",
        text: "We first determine whether Flutter is suitable for the app's functionality, platform dependencies, performance requirements and long-term roadmap.",
      },
      {
        title: "Shared Architecture, Platform-Aware Experience",
        text: "We reuse product logic where practical while respecting important iOS and Android differences in navigation, permissions, devices and user expectations.",
      },
    ],
  },
  cta: {
    title: "Launch Your Flutter App With a Clear Cross-Platform Plan",
    text: "Whether you are building a new product, migrating an existing application or extending your business systems to mobile users, SSA Soft can help define the right scope, architecture, integrations and release path. Start with a focused discussion about your users, platform requirements and business goals.",
    button: { label: "Start Your Flutter App", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Is Flutter suitable for every mobile application?",
        a: "No. Flutter is a strong option for many cross-platform products, but the decision should consider native features, background processing, hardware dependencies, performance requirements, integrations and the long-term roadmap.",
      },
      {
        q: "Can Flutter applications provide different experiences on iOS and Android?",
        a: "Yes. Shared code can be combined with platform-aware interfaces, behaviours and native integrations where different experiences are necessary.",
      },
      {
        q: "Can SSA Soft migrate an existing native app to Flutter?",
        a: "Yes. We first assess the current architecture, codebase, features, integrations and native dependencies before recommending complete migration, phased migration or an add-to-app approach.",
      },
      {
        q: "Can a Flutter app connect with our existing software?",
        a: "Yes. Flutter applications can connect with APIs, databases, payment platforms, CRM systems, cloud services and other internal or third-party software.",
      },
      {
        q: "Do you test Flutter applications on both iOS and Android?",
        a: "Yes. Testing can cover functionality, interfaces, integrations, security, performance, screen sizes, devices and relevant operating-system versions.",
      },
      {
        q: "Do you support App Store and Google Play deployment?",
        a: "Yes. Our services can include release preparation, store configuration, technical submission support and resolution of issues identified during review.",
      },
      {
        q: "What support is available after launch?",
        a: "Post-launch support may include bug resolution, dependency upgrades, performance monitoring, platform compatibility updates and planned feature improvements.",
      },
    ],
  },
};

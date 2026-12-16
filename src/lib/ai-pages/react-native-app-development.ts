import {
  Code2,
  Cpu,
  Layers,
  Lightbulb,
  ListChecks,
  Palette,
  Plug,
  RefreshCw,
  Smartphone,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const reactNativeAppDevelopment: AiPageContent = {
  path: "/services/mobile-app-development/react-native-app-development/",
  meta: {
    title: "React Native App Development Services | Build for Both",
    description:
      "Why build two separate apps? SSA Soft's React Native app development services create iOS and Android experiences with shared code. Let's plan your launch.",
  },
  hero: {
    title: "[React Native App] Development Services",
    text: "SSA Soft designs and develops secure, high-performing React Native applications for iOS and Android. From product strategy and platform-aware UX/UI to backend integration, native functionality, testing, store deployment and continued improvement, we build cross-platform apps around real users, business workflows and long-term product requirements.",
    cta: { label: "Build With React Native", href: "/contact-us/" },
    cards: [
      { label: "Cross-Platform", icon: Layers },
      { label: "Reusable Code", icon: Code2 },
      { label: "Native Performance", icon: Zap },
      { label: "Scalability", icon: TrendingUp },
    ],
  },
  why: {
    kicker: "- Why React Native Development Matters",
    title: "Why [React Native Matters for Cross-Platform] Product Delivery",
    paragraphs: [
      "Businesses often need to provide the same core services to both iOS and Android users. Managing separate applications can duplicate development effort, complicate feature releases and create inconsistent maintenance priorities.",
      "React Native allows much of the product logic and interface system to be shared while still rendering through native platform components. This can simplify coordinated releases and long-term development without requiring every platform interaction to be identical. However, the framework must be supported by appropriate architecture, reliable libraries, native integration planning and testing on both operating systems. SSA Soft uses React Native when this balance supports the product—not simply because a shared codebase appears faster.",
    ],
    card: {
      title: "Build High-Performance Apps Across Platforms",
      image: "/images/rn-why-card.webp",
      items: [
        "Cross-Platform Development",
        "Reusable Components",
        "Native-Like Performance",
        "Third-Party Integrations",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[End-to-End React Native App] Development Services",
    text: "We support the complete application lifecycle, from determining whether React Native suits the product to deployment and continued improvement. Every service is aligned with the app's users, platform requirements, integrations, performance needs and future roadmap.",
    items: [
      {
        title: "React Native Consulting and Architecture",
        text: "We assess business requirements, target platforms, application complexity, native dependencies, backend systems and future plans before defining the product architecture.",
        icon: Lightbulb,
      },
      {
        title: "Custom React Native App Development",
        text: "SSA Soft develops customer-facing, enterprise and internal mobile applications using React Native, with functionality designed around specific workflows and product goals.",
        icon: Smartphone,
      },
      {
        title: "React Native UX/UI Design",
        text: "We create user journeys, wireframes, prototypes and reusable interface systems while accounting for relevant iOS and Android navigation and interaction patterns.",
        icon: Palette,
      },
      {
        title: "Backend and API Integration",
        text: "Our team connects React Native apps with APIs, databases, payment platforms, CRM systems, cloud services and existing business software through secure data flows.",
        icon: Plug,
      },
      {
        title: "Native Module and Device Integration",
        text: "We implement platform-specific functionality when an application needs access to device hardware, native SDKs, payments, authentication, notifications or specialized APIs.",
        icon: Cpu,
      },
      {
        title: "React Native Migration and Modernization",
        text: "We assess existing native or cross-platform applications and plan phased migration, framework upgrades, architecture improvements or selective module replacement.",
        icon: RefreshCw,
      },
      {
        title: "Testing, Deployment and Support",
        text: "SSA Soft tests the app across supported platforms and devices, assists with App Store and Google Play deployment, and provides maintenance, updates and product enhancements.",
        icon: ListChecks,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "React Native App Development Process",
    text: "Our process aligns product strategy, shared architecture, platform-specific requirements and quality assurance. Each stage creates a clear output before development moves forward.",
    center: {
      title: "React Native [Development] Process",
      text: "Our process aligns product strategy, shared architecture, platform-specific requirements and quality assurance.",
    },
    // Same 7-point ring as the AI pages, with this page's live icons. The live step titles carry
    // "01."–"07." prefixes; the ring shows the order already, so they are left out.
    steps: [
      {
        title: "Product Discovery and Framework Assessment",
        text: "We clarify the users, business goals, workflows, functionality and platform requirements while determining whether React Native is suitable.",
        icon: icon("decision-maker.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Requirements and Architecture Planning",
        text: "Our team defines the release scope, application structure, state and data flows, backend systems, integrations, native dependencies and security requirements.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "UX/UI Design and Prototyping",
        text: "We map user journeys and create responsive interfaces that maintain product consistency while respecting important iOS and Android differences.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "React Native and Backend Development",
        text: "Developers build the mobile application, reusable components, backend services, databases, APIs and administrative functionality in controlled delivery cycles.",
        icon: icon("evaluation.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Native Integration and Security",
        text: "We connect platform APIs, device features and third-party services while implementing authentication, permissions, secure communication and data-protection controls.",
        icon: icon("architecture.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Cross-Platform Testing and Release",
        text: "The application is tested across relevant devices, screen sizes, operating-system versions and user scenarios before store deployment.",
        icon: icon("roadmap.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Monitoring and Product Evolution",
        text: "After launch, we review crashes, performance, user feedback, platform updates and changing business requirements to guide future releases.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [React Native Applications]",
    text: "We select the architecture, libraries and supporting technologies according to product requirements, native integrations, security, performance and maintainability—not merely framework popularity.",
    // Three rows of two half-width cards.
    groups: [
      {
        title: "Core Development",
        cols: 2,
        items: ["React", "JavaScript", "TypeScript", "Expo (Where Appropriate)"],
      },
      {
        title: "Application Architecture",
        cols: 2,
        items: [
          "Reusable Components",
          "Modular Architecture",
          "React Navigation",
          "State-Management Patterns",
          "Native Modules",
        ],
      },
      {
        title: "Native Platform Support",
        cols: 2,
        items: ["Swift and Objective-C", "Kotlin and Java", "Xcode", "Android Studio"],
      },
      {
        title: "Backend and APIs",
        cols: 2,
        items: ["Java", "Python", "PHP", "Laravel", "REST APIs", "Postman"],
      },
      {
        title: "Cloud and Infrastructure",
        cols: 2,
        items: ["AWS", "Firebase", "Kubernetes", "CI/CD Environments"],
      },
      {
        title: "Testing and Quality",
        cols: 2,
        items: [
          "Jest",
          "React Native Testing Library",
          "Device and Integration Testing",
          "Performance and Crash Monitoring",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[React Native Applications for] Different Business Environments",
    text: "Each industry has different workflows, data requirements, integrations and user expectations. SSA Soft adapts its React Native development approach to the environment in which the application will operate.",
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
        text: "Account management, onboarding, payment workflows, financial dashboards and transaction-focused mobile applications.",
        image: industry("si-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Mobile shopping, product discovery, customer accounts, loyalty programs, payments and order management.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "Logistics and Transportation",
        text: "Driver applications, shipment tracking, fleet operations, routing, delivery confirmation and field reporting.",
        image: industry("rn-logistics.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Equipment workflows, inventory access, asset tracking, field tools and operational monitoring.",
        image: industry("rn-manufacturing.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Learning applications, assessments, course access, student communication and administrative tools.",
        image: industry("wa-education.webp"),
        href: "#",
      },
      {
        title: "Travel and Hospitality",
        text: "Booking, mobile check-in, guest services, itineraries, notifications and location-aware features.",
        image: industry("saas-travel.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Client portals, scheduling, field-service tools, document workflows and internal productivity applications.",
        image: industry("wa-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [React Native App Development]",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Quality Beyond Initial Release",
        text: "SSA Soft supports testing, store deployment, issue resolution, framework upgrades, compatibility updates and planned product improvements after launch.",
      },
      {
        title: "Complete Product Engineering",
        text: "Mobile engineers work with UX/UI designers, backend developers, QA specialists, cloud professionals and technical consultants throughout delivery.",
      },
      {
        title: "Native Integration Capability",
        text: "React Native developers can work with native technologies when the application requires device APIs, specialized SDKs or platform-specific performance.",
      },
      {
        title: "USA-Headquartered Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company with capabilities across React Native, native mobile development, backend engineering, APIs, cloud infrastructure, UX/UI and software integration.",
      },
      {
        title: "Framework Fit Before Framework Preference",
        text: "We first assess whether React Native suits the product's functionality, native dependencies, performance requirements and long-term roadmap.",
      },
      {
        title: "Shared Architecture With Platform Control",
        text: "We share components and business logic where practical while allowing platform-specific behavior when iOS and Android requirements differ.",
      },
    ],
  },
  cta: {
    title: "Launch Your React Native App With a Clear Cross-Platform Plan",
    text: "Whether you are developing a new mobile product, migrating separate native applications or extending an existing business platform, SSA Soft can help define the right architecture, shared functionality, native integrations and release path. Start with a focused discussion about your users, essential workflows and product goals.",
    button: { label: "Start Your App", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Is React Native suitable for every mobile application?",
        a: "No. React Native works well for many cross-platform products, but native development may be more appropriate for highly specialized hardware access, intensive graphics, complex background processing or deeply platform-specific experiences.",
      },
      {
        q: "Does React Native create identical apps for iOS and Android?",
        a: "Not necessarily. Core logic and reusable components can be shared, while navigation, interface behavior, permissions and native functionality can be adapted for each platform.",
      },
      {
        q: "Can SSA Soft migrate an existing native app to React Native?",
        a: "Yes. We first assess the current codebase, architecture, features, APIs, native dependencies and business risks before recommending complete or phased migration.",
      },
      {
        q: "Can React Native connect with our existing systems?",
        a: "Yes. React Native applications can connect with APIs, databases, payment platforms, CRM systems, cloud services and other internal or third-party software.",
      },
      {
        q: "How do you handle functionality not available in React Native?",
        a: "Where an existing library is unsuitable, native modules can be developed using technologies such as Swift, Objective-C, Kotlin or Java and connected to the React Native application.",
      },
      {
        q: "Do you test React Native apps on both platforms?",
        a: "Yes. Testing should cover iOS and Android functionality, interfaces, integrations, permissions, performance, devices, screen sizes and relevant operating-system versions.",
      },
      {
        q: "What support is available after launch?",
        a: "Post-launch support may include bug resolution, dependency upgrades, platform compatibility updates, performance monitoring and planned feature enhancements.",
      },
    ],
  },
};

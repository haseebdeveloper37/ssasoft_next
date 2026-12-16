import {
  Boxes,
  Code2,
  Component,
  Gauge,
  LayoutDashboard,
  MonitorSmartphone,
  Plug,
  RefreshCw,
  Layers,
  PenTool,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const frontEndWebDevelopment: AiPageContent = {
  path: "/services/web-development/front-end-web-development/",
  meta: {
    title: "Front End Development Services | Remove UI Friction",
    description:
      "Turn clunky screens into easy-to-use experiences. SSA Soft's front end development services build responsive, accessible interfaces. Discuss your UI needs.",
  },
  hero: {
    title: "Front End Web [Development Services]",
    text: "SSA Soft delivers front end web development services that turn product ideas and UI/UX designs into fast, responsive, and scalable web experiences. We build modern interfaces that connect smoothly with backend systems, perform across devices, and remain easy to maintain as your product grows.",
    cta: { label: "Start Your Frontend Project", href: "/contact-us/" },
    cards: [
      { label: "UI Engineering", icon: PenTool },
      { label: "Mobile Responsive", icon: MonitorSmartphone },
      { label: "Component Systems", icon: Component },
      { label: "Performance Optimization", icon: Gauge },
    ],
  },
  why: {
    kicker: "- Why Frontend Development",
    title: "When [Your Digital Product Needs More Than] a Good-Looking Interface",
    paragraphs: [
      "A modern frontend must do more than match a design. It needs to load quickly, guide users clearly, work across devices, and support the business logic behind every interaction.",
      "Our frontend development services combine UI engineering, application architecture, responsive development, performance optimization, and backend integration to create digital products people can use with confidence.",
      "SSA Soft helps businesses turn complex workflows into intuitive web experiences built for long-term growth.",
    ],
    card: {
      title: "Create Engaging Web Experiences That Perform",
      image: "/images/fe-why-card.webp",
      items: ["Modern UI", "Responsive Design", "Interactive Experiences", "Fast Performance"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Front End Development Services] We Provide",
    text: "From new web applications to existing product modernization, our frontend engineers build interfaces around usability, performance, maintainability, and business requirements.",
    items: [
      {
        title: "Custom Front-End Development",
        text: "Build tailored interfaces around your workflows, users, brand, and product requirements using reusable frontend architecture.",
        icon: Code2,
      },
      {
        title: "Web Application Development",
        text: "Create responsive interfaces for SaaS platforms, portals, dashboards, enterprise applications, and customer-facing web products.",
        icon: LayoutDashboard,
      },
      {
        title: "React & Next.js Development",
        text: "Develop component-driven applications with React and Next.js for scalable products, dynamic interfaces, and flexible rendering needs.",
        icon: Boxes,
      },
      {
        title: "Angular & Vue.js Development",
        text: "Build structured and maintainable applications using Angular or Vue.js based on product complexity and engineering requirements.",
        icon: Layers,
      },
      {
        title: "Frontend Modernization",
        text: "Upgrade legacy interfaces, outdated frameworks, dependencies, and frontend architecture without unnecessary disruption to working business functionality.",
        icon: RefreshCw,
      },
      {
        // The live card shows no title; "Performance Optimization" is its heading in the page HTML.
        title: "Performance Optimization",
        text: "Improve rendering, loading behavior, JavaScript execution, assets, and Core Web Vitals to create faster user experiences.",
        icon: Gauge,
      },
      {
        title: "API & Backend Integration",
        text: "Connect frontend applications with REST APIs, authentication services, databases, payment platforms, CRMs, and other business systems.",
        icon: Plug,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our Front End Development Process",
    text: "We follow a structured process that connects product requirements, UI/UX, frontend architecture, backend systems, testing, and deployment.",
    center: {
      title: "Our [Front End Development] Process",
      text: "Connecting product requirements, UI/UX, frontend architecture, backend systems, testing, and deployment.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery & Requirements",
        text: "Understand users, business goals, product workflows, existing systems, and technical requirements.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "UX & Design Review",
        text: "Review designs, user journeys, responsive behavior, interaction states, and development dependencies.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Frontend Architecture",
        text: "Define frameworks, components, state management, rendering strategy, integrations, and coding standards.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "UI Development",
        text: "Build responsive screens, reusable components, navigation, forms, dashboards, and frontend application logic.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "API Integration",
        text: "Connect the interface with backend services, authentication, third-party APIs, and business data.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Testing & Optimization",
        text: "Test functionality, responsiveness, browser compatibility, accessibility, and frontend performance.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Deployment & Support",
        text: "Prepare the frontend for production and support future features, updates, and performance improvements.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [Front End Development Services]",
    text: "We select frontend technologies according to product requirements, application complexity, team structure, and long-term maintainability.",
    // One full-width card, items in a 3 × 3 grid.
    groups: [
      {
        title: "Technologies",
        cols: 3,
        items: [
          "React.js",
          "Next.js",
          "Angular",
          "Vue.js",
          "JavaScript",
          "TypeScript",
          "HTML5",
          "CSS3 / Tailwind CSS",
          "Redux / State Management",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Front End Development] Across Industries",
    text: "We build user-facing applications for businesses with different workflows, data requirements, customers, and operational environments.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Patient portals, clinical dashboards, appointment interfaces, and healthcare workflow applications.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Financial dashboards, account portals, transaction interfaces, and secure customer-facing applications.",
        image: industry("si-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Product discovery, search, filtering, shopping carts, checkout experiences, and customer accounts.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Subscription platforms, onboarding flows, user dashboards, administration panels, and product interfaces.",
        image: industry("ml-saas.png"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Property portals, search experiences, listing dashboards, customer portals, and management applications.",
        image: industry("lam-real-estate.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Shipment tracking, fleet dashboards, scheduling interfaces, and operational monitoring systems.",
        image: industry("rn-logistics.webp"),
        href: "#",
      },
      {
        title: "Education and Training",
        text: "Learning platforms, student portals, dashboards, assessments, and interactive education applications.",
        image: industry("wa-education.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [Front End Web Development?]",
    text: "We approach frontend development as product engineering—not simply design implementation. Every interface is built around usability, system architecture, performance, and future product growth.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Ongoing Development Support",
        text: "Continue improving your frontend through feature development, framework upgrades, maintenance, and performance enhancements.",
      },
      {
        title: "Scalable Architecture",
        text: "Reusable components, clean application structure, and design systems make future development easier to manage.",
      },
      {
        title: "Performance Focused",
        text: "We consider rendering, data loading, assets, JavaScript execution, and Core Web Vitals throughout development.",
      },
      {
        title: "Business-Driven Development",
        text: "We understand your workflows and product goals before recommending frameworks or architecture.",
      },
      {
        title: "Experienced Frontend Engineers",
        text: "Work with developers experienced in modern JavaScript frameworks, complex applications, and backend integrations.",
      },
      {
        title: "Responsive By Design",
        text: "Interfaces are developed for practical use across desktop, tablet, and mobile experiences.",
      },
    ],
  },
  cta: {
    title: "Ready To Build A Better Frontend Experience?",
    text: "Whether you are launching a new web application, modernizing an existing frontend, or expanding your engineering team, SSA Soft can help you build an interface designed for users and ready for growth.",
    button: { label: "Talk To Our Frontend Experts", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What are front end web development services?",
        a: "Front end web development services cover the development of the user-facing part of websites and web applications, including responsive interfaces, application logic, API integrations, accessibility, performance, and browser compatibility.",
      },
      {
        q: "Which frontend technologies does SSA Soft use?",
        a: "Our frontend developers work with React, Next.js, Angular, Vue.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, and supporting frontend technologies.",
      },
      {
        q: "Can you work with our existing frontend application?",
        a: "Yes. We can extend, refactor, modernize, optimize, or migrate an existing frontend while preserving valuable functionality and integrations.",
      },
      {
        q: "Do you integrate frontend applications with existing backends?",
        a: "Yes. We integrate frontend applications with REST APIs, GraphQL, authentication systems, databases, payment services, CRMs, ERPs, and third-party platforms.",
      },
      {
        q: "Can you improve frontend performance?",
        a: "Yes. We can analyze loading behavior, rendering, JavaScript execution, assets, caching, data fetching, and Core Web Vitals to identify performance improvements.",
      },
    ],
  },
};

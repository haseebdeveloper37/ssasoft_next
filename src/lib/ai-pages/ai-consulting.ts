import {
  ClipboardList,
  Compass,
  Gauge,
  Map as MapIcon,
  Plug,
  Route,
  ScanSearch,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const aiConsulting: AiPageContent = {
  path: "/services/ai-development/ai-consulting/",
  meta: {
    title: "AI Consulting Services | Know What to Build",
    description:
      "Unsure where AI fits your business? SSA Soft's AI consulting services assess readiness, prioritize use cases, and shape a clear roadmap. Let's talk.",
  },
  hero: {
    title: "[AI Consulting] Services",
    text: "Turn your AI ideas into a clear business roadmap. SSA Soft provides AI Consulting Services that help SMBs and enterprises identify the right AI opportunities, assess data and system readiness, and plan AI solutions that support real business goals.\n\nFrom AI strategy consulting to implementation planning, our team helps you decide what to build, how to build it, and how AI can fit inside your existing workflows, software, and operations.",
    cta: { label: "Plan Your AI Strategy", href: "/contact-us/" },
    cards: [
      { label: "AI Strategy", icon: Compass },
      { label: "Use Case Discovery", icon: ScanSearch },
      { label: "AI Roadmaps", icon: MapIcon },
      { label: "Implementation Planning", icon: ClipboardList },
    ],
  },
  why: {
    kicker: "- Why AI Consulting",
    title: "Why [AI Consulting] Matter",
    paragraphs: [
      "AI creates the most value when it starts with a clear business purpose. SSA Soft helps businesses find practical AI use cases, review data readiness, understand existing systems, and build a roadmap that connects artificial intelligence with real business outcomes.",
      "As your AI consulting partner, SSA Soft helps you use AI for smarter workflows, better decisions, faster operations, stronger customer experiences, and scalable digital growth.",
    ],
    card: {
      title: "Turn AI Ideas into a Clear Business Strategy",
      image: "/images/ai-consulting-why-card.webp",
      items: ["AI Strategy & Roadmaps", "AI Readiness Assessment", "Use Case Discovery", "AI Implementation Planning"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Artificial Intelligence Consulting] Services We Provide",
    text: "SSA Soft helps businesses plan AI with clarity, structure, and practical execution in mind. Our AI consulting services are designed for companies that want business value, not random AI experiments.",
    items: [
      {
        title: "AI Strategy Consulting",
        text: "We help you define a clear AI strategy based on your business goals, workflows, users, data, and growth plans.",
        icon: Compass,
      },
      {
        title: "AI Readiness Assessment",
        text: "SSA Soft reviews your data, software systems, processes, integrations, security needs, and technical environment to understand how ready your business is for AI.",
        icon: Gauge,
      },
      {
        title: "AI Use Case Discovery",
        text: "We identify high-value AI use cases across operations, customer support, sales, marketing, finance, reporting, software products, and internal workflows.",
        icon: Search,
      },
      {
        title: "AI Roadmap Development",
        text: "We create a practical AI roadmap with priorities, phases, required data, technology choices, integration needs, timelines, and success metrics.",
        icon: Route,
      },
      {
        title: "Generative AI and LLM Consulting",
        text: "SSA Soft helps businesses plan AI chatbots, AI agents, internal copilots, knowledge assistants, content tools, smart search, and LLM-powered workflows.",
        icon: Sparkles,
      },
      {
        title: "AI Automation Consulting",
        text: "We help you find where AI can improve workflow automation, document processing, decision support, reporting, task routing, and business process automation.",
        icon: Workflow,
      },
      {
        title: "AI Integration Consulting",
        text: "SSA Soft plans how AI should connect with your CRM, ERP, website, mobile app, database, dashboard, helpdesk, ecommerce platform, APIs, and custom software.",
        icon: Plug,
      },
      {
        title: "Responsible AI and Governance Consulting",
        text: "We help define practical rules for privacy, security, human review, access control, data handling, and responsible AI use.",
        icon: ShieldCheck,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our AI Consulting Process",
    text: "SSA Soft follows a clear AI consulting process that helps your team move from ideas to a practical plan.",
    center: {
      title: "Our [AI Consulting] Process",
      text: "SSA Soft follows a clear AI Consulting process that helps your team move from ideas to a practical plan.",
    },
    // Same 7-point ring as the AI Development page.
    steps: [
      {
        title: "Discovery",
        text: "We learn about your business goals, users, workflows, systems, data sources, and current technology environment.",
        icon: icon("discovery.png"),
        size: 40,
        angle: -55,
      },
      {
        title: "AI Opportunity Assessment",
        text: "We identify where AI can improve efficiency, customer experience, automation, reporting, decision-making, or product value.",
        icon: icon("career-opportunity.png"),
        size: 40,
        angle: -8,
      },
      {
        title: "Data and System Readiness Review",
        text: "We review your data quality, data access, software systems, APIs, security needs, and integration points.",
        icon: icon("interconnectivity-1.svg"),
        size: 40,
        angle: 41,
      },
      {
        title: "AI Strategy and Solution Planning",
        text: "We define the right AI use cases, technology approach, model options, workflow design, and business priorities.",
        icon: icon("strategy-planning-pr-svgrepo-com.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Feasibility, Risk, and Value Assessment",
        text: "We evaluate technical feasibility, implementation risks, expected business value, compliance needs, and the resources required for each proposed use case.",
        icon: icon("risk-management.png"),
        size: 40,
        angle: 139,
      },
      {
        title: "AI Roadmap Development",
        text: "We create a step-by-step roadmap with phases, scope, required resources, timeline, architecture, and success metrics.",
        icon: icon("roadmap.png"),
        size: 40,
        angle: 188,
      },
      {
        title: "Implementation Guidance",
        text: "SSA Soft can support the next stage with AI development, integration, testing, deployment, and long-term optimization.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[AI Technologies] And [Platforms] We Work with",
    text: "SSA Soft helps you choose the right AI technology based on your goals, data, workflow, budget, security needs, and existing systems.",
    groups: [
      {
        title: "AI Models and Platforms",
        cols: 4,
        items: [
          "OpenAI",
          "Google Gemini",
          "AWS AI Services",
          "Custom Machine Learning Models",
          "Anthropic Claude",
          "Azure AI",
          "Open-Source LLMs",
        ],
      },
      {
        title: "AI Development and Data Tools",
        cols: 2,
        items: [
          "Python",
          "PyTorch",
          "LangChain",
          "SQL Databases",
          "Data Pipelines",
          "TensorFlow",
          "Scikit-learn",
          "Vector Databases",
          "APIs",
          "Analytics Tools",
        ],
      },
      {
        title: "Business and Automation Integrations",
        cols: 2,
        items: [
          "CRM Systems",
          "Ecommerce Platforms",
          "Accounting Software",
          "Workflow Automation Tools",
          "ERP Systems",
          "Helpdesk Tools",
          "Dashboards",
          "Custom Business Applications",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support with AI Consulting",
    text: "SSA Soft provides business AI consulting for companies that want to use AI across operations, products, customer experience, automation, and analytics.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "AI consulting for patient support, scheduling workflows, document processing, reporting, billing support, and administrative automation.",
        image: industry("consulting-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance and Fintech",
        text: "AI strategy for fraud support, risk scoring, forecasting, reconciliation, document review, transaction insights, and compliance workflows.",
        image: industry("consulting-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "AI consulting for product recommendations, customer support, personalization, inventory insights, search, pricing analysis, and sales automation.",
        image: industry("consulting-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Software Companies",
        text: "AI roadmap planning for copilots, chatbots, smart search, analytics features, recommendation engines, and workflow automation.",
        image: industry("consulting-saas.png"),
        href: "#",
      },
      {
        title: "Logistics and Transportation",
        text: "AI consulting for route insights, shipment tracking, demand forecasting, warehouse workflows, exception alerts, and operational reporting.",
        image: industry("consulting-logistics.webp"),
        href: "#",
      },
      {
        title: "Education",
        text: "AI strategy for student support, admissions workflows, learning tools, document handling, scheduling, and internal knowledge assistants.",
        image: industry("consulting-education.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "AI consulting for lead routing, tenant support, property workflows, document automation, market insights, and reporting.",
        image: industry("consulting-real-estate.png"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "AI planning for client onboarding, proposal support, document review, knowledge assistants, reporting, and internal process automation.",
        image: industry("consulting-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we work",
    title: "Why Choose SSA Soft for [AI Consulting Services]",
    text: "SSA Soft combines AI strategy, software engineering, data planning, automation, and system integration to help businesses move from AI ideas to practical execution.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, with 120+ technology professionals and 100+ project deployments.",
      },
      {
        title: "Support From Strategy to Implementation",
        text: "SSA Soft can guide the AI strategy and support the development, integration, deployment, and optimization after consulting.",
      },
      {
        title: "Integration-Ready Planning",
        text: "We plan AI solutions around your existing CRM, ERP, databases, websites, apps, dashboards, and internal tools.",
      },
      {
        title: "Business-First AI Approach",
        text: "We start with your business goals, workflows, users, data, and expected outcomes.",
      },
      {
        title: "Practical Roadmaps",
        text: "You get a clear AI roadmap that your leadership, technical team, and business teams can understand.",
      },
      {
        title: "Software Engineering Strength",
        text: "SSA Soft brings experience across custom software, web apps, mobile apps, SaaS products, dashboards, cloud, APIs, and enterprise systems.",
      },
    ],
  },
  cta: {
    title: "Turn AI Ambition Into Measurable Business Value",
    text: "Ready to move from AI ideas to measurable business value? SSA Soft’s AI consulting services help you identify high-impact use cases, assess data and systems, reduce implementation risk, and create a practical roadmap. Gain the clarity, expertise, and direction needed to invest confidently and launch AI solutions that deliver results.",
    button: { label: "Plan Your AI Strategy", href: "/contact-us/" },
  },
  faq: {
    title: "AI Consulting Services FAQs",
    items: [
      {
        q: "Who needs AI consulting services?",
        a: "AI consulting is useful for SMBs, enterprises, SaaS companies, ecommerce brands, healthcare businesses, finance teams, and operations teams that want to use AI with a clear plan.",
      },
      {
        q: "What is included in AI strategy consulting?",
        a: "AI strategy consulting includes business goal review, use case discovery, data readiness, technology selection, risk planning, roadmap development, and implementation guidance.",
      },
      {
        q: "How does AI consulting help before AI development?",
        a: "AI consulting helps you understand what AI solution is worth building, what data is needed, how systems should connect, and what steps are required before development begins.",
      },
      {
        q: "Can SSA Soft help with generative AI and LLM consulting?",
        a: "Yes. SSA Soft helps businesses plan AI chatbots, AI agents, internal copilots, knowledge assistants, smart search, and LLM-powered workflows.",
      },
      {
        q: "Can AI connect with our existing business systems?",
        a: "Yes. AI solutions can connect with CRMs, ERPs, websites, mobile apps, databases, dashboards, ecommerce platforms, helpdesk tools, APIs, and custom software.",
      },
      {
        q: "Can SSA Soft build the AI solution after consulting?",
        a: "Yes. SSA Soft can support AI development, integration, testing, deployment, monitoring, and optimization after the consulting roadmap is complete.",
      },
    ],
  },
};

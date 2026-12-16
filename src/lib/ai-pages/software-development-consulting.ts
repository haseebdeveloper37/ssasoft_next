import {
  ClipboardList,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  Map as MapIcon,
  Network,
  RefreshCw,
  Smartphone,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const softwareDevelopmentConsulting: AiPageContent = {
  path: "/services/custom-software-development/software-development-consulting/",
  meta: {
    title: "Software Development Consulting Services | Plan First",
    description:
      "Get clarity before committing to code. SSA Soft's software development consulting services assess scope, architecture and delivery options. Let's talk.",
  },
  hero: {
    title: "Software Development [Consulting Services]",
    text: "SSA Soft helps businesses evaluate software ideas, improve existing systems, and make informed technology decisions before costly development begins. Our software development consultants align business goals, user needs, architecture, integrations, security, budget, and delivery risks into a practical roadmap your team can confidently execute.",
    cta: { label: "Let's Talk", href: "/contact-us/" },
    cards: [
      { label: "Strategy", icon: Compass },
      { label: "Architecture", icon: Network },
      { label: "Technology", icon: Cpu },
      { label: "Transformation", icon: TrendingUp },
    ],
  },
  why: {
    kicker: "- Why Software Development Consulting",
    title: "Make [the Right Decisions Before Development] Becomes Expensive",
    paragraphs: [
      "Software projects rarely fail because a team cannot write code. They fail when the problem is unclear, requirements keep changing, the architecture cannot scale, or technology decisions are made without understanding their long-term impact.",
      "Software development consulting creates clarity before major resources are committed. It connects business priorities with user needs, technical feasibility, budget, security, and operational constraints. The result is not another theoretical report. It is a practical direction for what should be built, improved, integrated, modernized, or avoided.",
      "SSA Soft helps businesses reduce uncertainty, prevent unnecessary rework, and move forward with stronger technical and commercial reasoning.",
    ],
    card: {
      title: "Build a Smarter Software Strategy",
      image: "/images/sdc-why-card.webp",
      items: ["Technology Consulting", "Software Architecture", "Digital Transformation", "Product Strategy"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Software Development Consulting Services Built] Around Your Decisions",
    text: "SSA Soft's custom software development consulting connects business objectives with product planning, technical design, and delivery preparation. Each service produces guidance and artifacts that support a defined decision or next step.",
    items: [
      {
        title: "Software Strategy and Business Alignment",
        text: "Connect software priorities with business goals, customer needs, operational workflows, growth plans, and measurable outcomes.",
        icon: Target,
      },
      {
        title: "Product Discovery and Requirements Consulting",
        text: "Define target users, business processes, functional requirements, constraints, priorities, assumptions, and acceptance criteria before development begins.",
        icon: Users,
      },
      {
        title: "Software Architecture and Design Consulting",
        text: "Plan application components, data flows, integrations, security controls, scalability, deployment, and long-term maintainability.",
        icon: Network,
      },
      {
        title: "Technology Stack and Platform Selection",
        text: "Compare programming frameworks, cloud platforms, databases, third-party products, and managed services against clear decision criteria.",
        icon: Layers,
      },
      {
        title: "Build, Buy, Integrate, or Modernize Advisory",
        text: "Assess existing systems and available products to determine whether custom development, integration, modernization, replacement, or phased improvement makes the most sense.",
        icon: RefreshCw,
      },
      {
        title: "Web, Mobile, and Application Development Consulting",
        text: "Plan web applications, mobile products, SaaS platforms, enterprise systems, portals, and internal tools around their users and operating requirements.",
        icon: Smartphone,
      },
      {
        title: "Development Roadmap, Scope, and Cost Planning",
        text: "Translate requirements into prioritized releases, delivery phases, dependencies, team needs, budget assumptions, and realistic milestones.",
        icon: MapIcon,
      },
      {
        title: "SDLC, Quality, and DevOps Consulting",
        text: "Improve development workflows, testing strategy, release management, CI/CD, documentation, security practices, and software delivery governance.",
        icon: GitBranch,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Software Development Consulting Process",
    text: "A consulting process should move from uncertainty to decisions, then from decisions to an execution-ready plan.",
    center: {
      title: "Our [Software Development Consulting] Process",
      text: "A consulting process should move from uncertainty to decisions, then from decisions to an execution-ready plan.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Decision and Goal Definition",
        text: "The engagement begins by identifying the decisions leadership needs to make and the outcomes the software initiative must support.",
        icon: icon("decision-maker.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Stakeholder and Workflow Discovery",
        text: "Interviews and working sessions uncover user needs, current processes, business rules, dependencies, bottlenecks, and competing priorities.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Current-System and Requirement Analysis",
        text: "Existing software, data, integrations, infrastructure, security, functional needs, and technical constraints are assessed together.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Feasibility and Option Evaluation",
        text: "Possible solutions are compared using business value, cost, delivery time, risk, scalability, maintainability, and team capability.",
        icon: icon("evaluation.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Architecture and Solution Planning",
        text: "The selected direction is translated into software architecture, major components, data flows, integrations, security controls, and technology recommendations.",
        icon: icon("architecture.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Roadmap and Implementation Planning",
        text: "Priorities become delivery phases, milestones, estimates, resource needs, dependencies, risk controls, and measurable success criteria.",
        icon: icon("roadmap.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Advisory Through Delivery",
        text: "Ongoing consulting can support development oversight, architecture decisions, scope changes, quality reviews, stakeholder alignment, and release planning.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Methods, Technologies,] and [Platforms We Evaluate]",
    text: "Technology recommendations are based on software requirements and operating needs rather than a predetermined stack.",
    groups: [
      {
        title: "Technologies",
        cols: 3,
        items: [
          "Product and Collaboration",
          "Architecture and Technical Design",
          "Application Technologies",
          "Cloud and Infrastructure",
          "Data and Integrations",
          "DevOps and Quality",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Software Consulting Adapted to] Industry Workflows",
    // The live intro opens with an internal note ("The same verified industry structure remains
    // consistent across SSA Soft's service pages."); only the customer-facing sentence is kept.
    text: "The consulting context changes according to each sector's users, workflows, systems, and delivery requirements.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Software strategy, patient and provider workflows, data access, application modernization, integrations, and secure system planning.",
        image: industry("wa-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Consulting for financial platforms, payment workflows, reporting, automation, risk systems, and data-driven applications.",
        image: industry("sdc-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Customer journeys, inventory systems, order workflows, integrations, marketplaces, and scalable digital commerce platforms.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Product roadmaps, multi-tenant architecture, subscription workflows, technical scaling, cloud platforms, and product modernization.",
        image: industry("sdc-saas.png"),
        href: "#",
      },
      {
        title: "Manufacturing and Operations",
        text: "Production systems, inventory management, reporting tools, automation, asset tracking, and process integration.",
        image: industry("sdc-manufacturing.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Fleet systems, tracking platforms, scheduling, route workflows, operational dashboards, and system connectivity.",
        image: industry("sdc-logistics.webp"),
        href: "#",
      },
      {
        title: "Education and Training",
        text: "Learning platforms, student portals, assessment systems, administration tools, and digital collaboration environments.",
        image: industry("wa-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Client portals, workflow systems, document management, case platforms, scheduling, reporting, and business automation.",
        image: industry("wa-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [Software Development Consulting]",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, supported by 120+ technology professionals and more than 100 project deployments.",
      },
      {
        title: "Continuity From Advice to Execution",
        text: "SSA Soft can remain involved through software design, development, testing, deployment, modernization, and ongoing technical guidance.",
      },
      {
        title: "Practical Technology Recommendations",
        text: "Platforms and tools are evaluated according to fit, cost, security, maintainability, integration needs, and long-term ownership.",
      },
      {
        title: "Decisions Before Development",
        text: "Every engagement begins with the business and technical decisions that must be resolved, not a predetermined solution or technology.",
      },
      {
        title: "Business and Engineering Alignment",
        text: "Consultants translate goals, workflows, and user needs into requirements and technical plans that engineering teams can act on.",
      },
      {
        title: "Implementation-Ready Deliverables",
        text: "Recommendations are supported by requirements, architecture, priorities, estimates, risks, decision records, and clear next steps.",
      },
    ],
  },
  cta: {
    title: "Turn Unclear Software Decisions Into an Executable Roadmap",
    text: "Move forward with a software strategy built around evidence rather than assumptions. SSA Soft helps you understand the real problem, compare the available options, identify technical risks, and define the right path for implementation.\n\nWhether you are planning a new application, modernizing a legacy system, reviewing an existing architecture, or recovering a delayed project, our software development consulting services provide the clarity your stakeholders and technical team need to make confident decisions and protect future investment.",
    button: { label: "Plan Your Software Strategy", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "When should we hire a software development consultant?",
        // The live answer is copied from the Custom Software page's off-the-shelf FAQ; this one is written from this page's copy.
        a: "Bring in a consultant before major resources are committed: when you are planning a new application, choosing technology, modernizing a legacy system, reviewing an existing architecture, or recovering a delayed project.",
      },
      {
        q: "Can SSA Soft review our existing software and architecture?",
        a: "Yes. We can assess the codebase, architecture, infrastructure, integrations, performance, security, maintainability, and alignment with current business requirements.",
      },
      {
        q: "Do you only provide recommendations, or can you implement them?",
        a: "SSA Soft can provide an independent consulting engagement, support your internal team, collaborate with another vendor, or handle complete design and development.",
      },
      {
        q: "What deliverables will we receive from the consulting process?",
        a: "Deliverables may include an assessment, requirements, solution options, architecture recommendations, technology selection, roadmap, cost assumptions, risk plan, and success metrics.",
      },
      {
        q: "Can your consultants work with our existing development team?",
        a: "Yes. Our consultants can work with business stakeholders, developers, product managers, architects, QA teams, and external vendors while your organization retains project ownership.",
      },
    ],
  },
};

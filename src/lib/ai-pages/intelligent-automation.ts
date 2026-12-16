import {
  BrainCircuit,
  Cog,
  FileScan,
  Lightbulb,
  Plug,
  ScanSearch,
  ScanText,
  Workflow,
  Zap,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const intelligentAutomation: AiPageContent = {
  path: "/services/ai-development/intelligent-automation/",
  meta: {
    title: "Intelligent Automation Services | Cut Bottlenecks | SSA Soft",
    description:
      "Tired of manual bottlenecks? SSA Soft's intelligent automation services combine AI, RPA and integrations to streamline operations. Share your challenge.",
  },
  hero: {
    title: "Intelligent Automation [Services]",
    text: "SSA Soft helps businesses turn manual workflows, repeated tasks, documents, approvals, and disconnected systems into smarter automated operations.\n\nOur Intelligent Automation Services combine AI, RPA, workflow automation, document processing, and system integrations to help teams move work faster, improve visibility, reduce operational friction, and make better use of business data.",
    cta: { label: "Start Your Automation Project", href: "/contact-us/" },
    cards: [
      { label: "Process Automation", icon: Zap },
      { label: "AI Decisions", icon: BrainCircuit },
      { label: "Document Processing", icon: ScanText },
      { label: "Smart Workflows", icon: Workflow },
    ],
  },
  why: {
    kicker: "- Why Intelligent automation",
    title: "Why [Intelligent Automation] Matters",
    paragraphs: [
      "Growth becomes easier to manage when documents, approvals, customer requests, system updates, and daily tasks move through one connected process. Intelligent automation helps businesses combine AI, workflow automation, RPA, document processing, and system integrations to create smarter operations.",
      "It can read information, route work, trigger actions, update systems, support decisions, and show progress through dashboards. SSA Soft helps businesses use intelligent automation to improve process speed, data accuracy, team coordination, and operational control across daily workflows.",
    ],
    card: {
      title: "Automate Business Operations with Intelligent AI",
      image: "/images/ai-ia-why-card.webp",
      items: [
        "AI-Powered Automation",
        "Intelligent Document Processing",
        "Predictive Decision-Making",
        "End-to-End Process Automation",
      ],
    },
  },
  solutions: {
    kicker: "- Services",
    title: "[Intelligent Automation Services] We Provide",
    text: "SSA Soft helps businesses create measurable value from intelligent automation by finding the right processes, choosing the right technology, and building automation that works inside real operations.",
    items: [
      {
        title: "Intelligent Automation Consulting Services",
        text: "SSA Soft helps businesses identify automation opportunities, define goals, choose the right technologies, and create a practical intelligent automation strategy.",
        icon: Lightbulb,
      },
      {
        title: "Process Discovery and Automation Planning",
        text: "We review workflows, systems, documents, approvals, data movement, and repeated tasks to find the best processes for automation.",
        icon: ScanSearch,
      },
      {
        title: "Intelligent Process Automation Development",
        text: "SSA Soft builds intelligent process automation solutions that connect tasks, approvals, data, documents, and systems into smarter business workflows.",
        icon: Cog,
      },
      {
        title: "Intelligent Document Processing Automation",
        text: "We build automation for invoices, forms, claims, purchase orders, contracts, reports, and business records using OCR, AI, and data extraction.",
        icon: FileScan,
      },
      {
        title: "Automation Integration and Support",
        text: "SSA Soft connects automation solutions with CRMs, ERPs, accounting systems, ecommerce platforms, helpdesk tools, databases, APIs, dashboards, and custom software, then supports them after launch.",
        icon: Plug,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Intelligent Automation Process",
    // The live page has no intro line under this heading; this one is written from the page's own copy.
    text: "SSA Soft follows a practical process to understand how your work moves today, find the right automation opportunities, and build solutions that work inside real operations.",
    center: {
      title: "Our [Intelligent Automation] Process",
      text: "We plan, build, and improve automation around how your business process actually works.",
    },
    // Same 7-point ring as the other AI pages, in the logical step order.
    steps: [
      {
        title: "Understand the Business Process",
        text: "We start by learning how the process works, who is involved, which systems are used, and what outcome the business wants.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Identify Automation Opportunities",
        text: "We review manual steps, repeated tasks, documents, data flow, approval paths, and system gaps to find the right starting point.",
        icon: icon("automation.png"),
        size: 40,
        angle: -8,
      },
      {
        title: "Define the Automation Strategy",
        text: "We choose the best approach for your use case, whether it needs workflow automation, RPA, AI agents, document processing, APIs, or custom software.",
        icon: icon("strategy-planning-pr-svgrepo-com.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Design the Solution",
        text: "SSA Soft defines the workflow logic, user roles, business rules, data movement, system actions, dashboards, and exception paths.",
        icon: icon("solution.png"),
        size: 40,
        angle: 90,
      },
      {
        title: "Build and Integrate",
        text: "We develop the intelligent automation solution and connect it with your business applications, databases, dashboards, APIs, and internal systems.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 139,
      },
      {
        title: "Test and Validate",
        text: "We test the automation with real scenarios, data, documents, approvals, user roles, system responses, and edge cases.",
        icon: icon("search.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Launch, Monitor, and Improve",
        text: "After launch, we monitor performance, improve workflows, update rules, expand automation, and support long-term process growth.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[Intelligent Automation Capabilities, Tools,] and [Integrations]",
    text: "The right intelligent automation solution depends on your workflows, data, documents, systems, security needs, and business goals.",
    groups: [
      {
        title: "Intelligent Automation Capabilities",
        cols: 4,
        items: [
          "Workflow Automation",
          "Robotic Process Automation",
          "Digital Process Automation",
          "Intelligent Document Processing",
          "AI-Powered Task Routing",
          "Approval Workflow Automation",
          "Data Extraction",
          "Document Classification",
          "Email and Message Understanding",
          "Rule-Based Automation",
          "Exception Handling",
          "Bot Monitoring",
          "Process Reporting",
          "Dashboard Updates",
          "Audit Trail Support",
          "Decision Support",
        ],
      },
      {
        title: "Tools and Platforms",
        cols: 2,
        items: [
          "Microsoft Power Automate",
          "UiPath",
          "Automation Anywhere",
          "Blue Prism",
          "Azure Logic Apps",
          "ServiceNow Workflows",
          "Salesforce Flow",
          "HubSpot Workflows",
          "Anthropic",
          "Python",
          "SQL Databases",
          "Zapier",
          "Make",
          "n8n",
          "ABBYY",
          "Amazon Textract",
          "Azure AI Document Intelligence",
          "OpenAI",
          "Google Gemini",
          "LangChain",
          "APIs",
        ],
      },
      {
        title: "Integration Targets",
        cols: 2,
        items: [
          "CRM Systems",
          "Accounting Software",
          "Helpdesk Systems",
          "Inventory Systems",
          "Databases",
          "Email Platforms",
          "Web Applications",
          "Custom Business Software",
          "ERP Systems",
          "Ecommerce Platforms",
          "HR Systems",
          "Document Management Systems",
          "Spreadsheets",
          "Business Dashboards",
          "Mobile Applications",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Intelligent automation can support different industries when it is connected to the right workflows, documents, data, and systems.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Intelligent automation can support appointment workflows, billing support, patient document routing, reporting, claims support, and administrative approvals.",
        image: industry("ia-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Automation can support invoice approvals, transaction reviews, compliance workflows, risk alerts, reconciliation, and financial reporting.",
        image: industry("ia-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail & Ecommerce",
        text: "Intelligent automation can support order updates, return workflows, product data, inventory checks, customer requests, and supplier communication.",
        image: industry("ia-retail.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Automation can support production reports, quality records, supplier workflows, inventory updates, maintenance tasks, and operational dashboards.",
        image: industry("ia-manufacturing.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Intelligent automation can support shipment updates, route documentation, delivery notifications, vendor communication, and warehouse workflows.",
        image: industry("ia-logistics.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Automation can support tenant requests, lease documents, property updates, maintenance workflows, lead routing, and reporting.",
        image: industry("ia-real-estate.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Intelligent automation can support admissions workflows, student records, document collection, scheduling, approvals, and administrative communication.",
        image: industry("ia-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Automation can support client onboarding, document approvals, billing workflows, CRM updates, reporting, and internal operations.",
        image: industry("ia-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft for [Intelligent Automation Services]",
    text: "SSA Soft combines business process understanding, AI development, software engineering, system integration, and long-term support to build intelligent automation solutions that create measurable operational value.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, with 120+ technology professionals and 100+ project deployments.",
      },
      {
        title: "Support Beyond Launch",
        text: "SSA Soft helps monitor, update, improve, and expand intelligent automation as your workflows, teams, and systems grow.",
      },
      {
        title: "Clear Visibility and Reporting",
        text: "Our solutions can include dashboards, status tracking, approval visibility, audit trails, alerts, and process performance insights.",
      },
      {
        title: "Business-First Automation",
        text: "We focus on workflows where automation can improve speed, visibility, data quality, and business control.",
      },
      {
        title: "End-to-End Automation Capability",
        text: "We can combine workflow automation, RPA, AI agents, document processing, APIs, dashboards, and custom software into one connected solution.",
      },
      {
        title: "Integration-Ready Delivery",
        text: "We connect automation with CRMs, ERPs, accounting tools, ecommerce platforms, helpdesk systems, databases, APIs, and internal software.",
      },
    ],
  },
  cta: {
    title: "Ready to Build Smarter Business Processes?",
    text: "SSA Soft helps businesses use intelligent automation to connect workflows, documents, approvals, data, and systems into faster, more visible operations.\n\nWhether you want to automate a single process or improve automation across departments, our team can help you plan, build, integrate, and support the right intelligent automation solution.",
    button: { label: "Start Your Automation Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How is intelligent automation different from workflow automation?",
        a: "Workflow automation moves tasks through predefined steps. Intelligent automation can also use AI, document processing, RPA, and data to support smarter actions inside the process.",
      },
      {
        q: "How is intelligent automation different from RPA?",
        a: "RPA automates repetitive digital tasks. Intelligent automation is broader because it can combine RPA with AI, OCR, NLP, workflow automation, dashboards, and system integrations.",
      },
      {
        q: "What business processes can be automated with intelligent automation?",
        a: "Businesses can automate invoice approvals, document workflows, customer support, HR onboarding, CRM updates, ecommerce operations, IT requests, reporting, and finance workflows.",
      },
      {
        q: "Can SSA Soft provide intelligent automation consulting services?",
        a: "Yes. SSA Soft can help with automation strategy, process discovery, technology selection, solution design, implementation, integration, monitoring, and long-term support.",
      },
    ],
  },
};

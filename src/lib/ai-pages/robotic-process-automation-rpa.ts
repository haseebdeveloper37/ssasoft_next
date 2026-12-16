import {
  ArrowRightLeft,
  Bot,
  BrainCircuit,
  ClipboardCheck,
  Database,
  LifeBuoy,
  Lightbulb,
  ListChecks,
  Plug,
  Rocket,
  Zap,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const roboticProcessAutomation: AiPageContent = {
  path: "/services/ai-development/robotic-process-automation-rpa/",
  meta: {
    title: "Robotic Process Automation RPA Development Services",
    description:
      "Stop retyping the same data. SSA Soft's robotic process automation services build bots to handle repetitive tasks across your apps. Tell us what to automate.",
  },
  hero: {
    title: "Robotic Process [Automation Development] Services",
    text: "SSA Soft provides Robotic Process Automation Development Services that help businesses turn repetitive, rule-based tasks into reliable automated workflows. Our RPA solutions support finance, HR, operations, customer service, ecommerce, and back-office teams by automating data entry, document handling, approvals, reporting, and system updates across connected business applications.",
    cta: { label: "Automate Your Business Process", href: "/contact-us/" },
    cards: [
      { label: "Digital Bots", icon: Bot },
      { label: "Task Automation", icon: Zap },
      { label: "Data Processing", icon: Database },
      { label: "System Integration", icon: Plug },
    ],
  },
  why: {
    kicker: "- Why RPA Matters",
    title: "Why [Robotic Process Automation] Matters",
    paragraphs: [
      "Daily operations become easier to scale when repeated clicks, data movement, approvals, and reports are handled by reliable automation.",
      "Robotic process automation helps businesses automate rule-based work across CRMs, ERPs, accounting tools, ecommerce platforms, spreadsheets, and internal systems. RPA bots complete routine digital tasks with speed, accuracy, and consistency.",
      "SSA Soft helps businesses turn these repeated workflows into automated processes that improve productivity, reporting, data quality, and operational visibility.",
    ],
    card: {
      title: "Automate Repetitive Work with Digital Bots",
      image: "/images/ai-rpa-why-card.webp",
      items: [
        "Repetitive Task Automation",
        "Data Entry Automation",
        "Invoice & Document Processing",
        "Cross-System Automation",
      ],
    },
  },
  solutions: {
    kicker: "- Our Services",
    title: "[RPA Services] We Provide",
    text: "SSA Soft helps businesses create measurable value from robotic process automation by identifying the right workflows, building reliable software bots, connecting business systems, and supporting automation after launch.",
    items: [
      {
        title: "RPA Consulting Services",
        text: "SSA Soft helps businesses identify automation opportunities, define the right RPA strategy, and create a clear roadmap for robotic process automation services.",
        icon: Lightbulb,
      },
      {
        title: "RPA Process Assessment",
        text: "We analyze existing workflows, systems, task volume, business rules, and process gaps to find where RPA automation can create real value.",
        icon: ClipboardCheck,
      },
      {
        title: "Custom RPA Bot Development",
        text: "SSA Soft develops custom RPA bots that automate repetitive digital tasks such as data entry, record updates, report generation, and file handling.",
        icon: Bot,
      },
      {
        title: "RPA Solution Implementation",
        text: "We design, build, test, and deploy complete RPA solutions that automate business processes across connected systems and departments.",
        icon: Rocket,
      },
      {
        title: "RPA Integration Services",
        text: "We connect RPA bots with CRMs, ERPs, accounting software, ecommerce platforms, databases, dashboards, APIs, and custom business applications.",
        icon: Plug,
      },
      {
        title: "AI-Enhanced RPA Automation",
        text: "SSA Soft combines RPA with AI, OCR, NLP, and machine learning to automate workflows involving documents, emails, forms, and business data.",
        icon: BrainCircuit,
      },
      {
        title: "RPA Migration Services",
        text: "We help businesses move existing bots, scripts, or manual automation workflows to more scalable and maintainable RPA environments.",
        icon: ArrowRightLeft,
      },
      {
        title: "RPA Maintenance and Support",
        text: "SSA Soft provides ongoing RPA support, bot monitoring, workflow updates, troubleshooting, and performance optimization after deployment.",
        icon: LifeBuoy,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our RPA Development Process",
    // The live page has no intro line under this heading; this one is written from the page's own copy.
    text: "SSA Soft follows a practical process to understand your workflow, build reliable RPA bots, and turn automation into a working part of your daily operations.",
    center: {
      title: "Our [RPA Development] Process",
      text: "We build RPA bots around how your business process actually works.",
    },
    // Same 7-point ring as the other AI pages.
    steps: [
      {
        title: "Discover the Business Process",
        text: "We start by understanding the task, users, systems, steps, data, frequency, and business goal. This helps us find where automation can create real value.",
        icon: icon("roadmap.png"),
        size: 38,
        angle: -55,
      },
      {
        title: "Map the Workflow",
        text: "We document each step in the process, including inputs, outputs, decision points, exceptions, approvals, and system actions. A clear workflow map helps the bot follow the right path.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Choose the Right Automation Model",
        text: "We decide whether the process needs attended automation, unattended automation, hybrid automation, API integration, UI automation, document processing, or AI support. The solution is shaped around your process and technology environment.",
        icon: icon("puzzle-1.png"),
        size: 38,
        angle: 41,
      },
      {
        title: "Build the RPA Bot",
        text: "SSA Soft develops the bot logic, business rules, triggers, data handling, forms, system actions, and exception paths. The bot is built for reliability, visibility, and future updates.",
        icon: icon("bot.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Integrate With Business Systems",
        text: "We connect the bot with the required applications, databases, CRMs, ERPs, ecommerce platforms, dashboards, APIs, or internal tools. This turns automation into a working part of your daily operations.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 139,
      },
      {
        title: "Test Accuracy and Performance",
        text: "We test the bot with real workflow scenarios, sample data, edge cases, approval steps, and system responses. Testing helps confirm that the automation follows the process correctly.",
        icon: icon("search.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Deploy, Monitor, and Improve",
        text: "We launch the automation, monitor bot activity, review exceptions, improve performance, and support updates as your workflow grows.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[RPA Capabilities, Tools,] and [Integration Targets]",
    text: "The right RPA setup depends on your process, systems, data, security needs, and scale goals.",
    groups: [
      {
        title: "RPA Capabilities",
        cols: 4,
        items: [
          "Rule-Based Task Automation",
          "Data Entry Automation",
          "Workflow Automation",
          "Invoice Processing Automation",
          "Document Processing",
          "Report Automation",
          "CRM Automation",
          "Exception Handling",
          "ERP Automation",
          "Email and File Automation",
          "Approval Workflow Automation",
          "Attended Automation",
          "Unattended Automation",
          "Hybrid Automation",
          "Bot Monitoring",
          "Audit Trail Support",
        ],
      },
      {
        title: "RPA Platforms and Tools",
        cols: 2,
        items: [
          "UiPath",
          "Microsoft Power Automate",
          "Automation Anywhere",
          "Blue Prism",
          "ABBYY",
          "Amazon Textract",
          "Kubernetes",
          "Azure AI Document Intelligence",
          "OCR Tools",
          "Python",
          "APIs",
          "SQL Databases",
          "AWS",
          "Microsoft Azure",
          "Docker",
        ],
      },
      {
        title: "Integration Targets",
        cols: 2,
        items: [
          "CRM Systems",
          "ERP Systems",
          "Accounting Software",
          "Ecommerce Platforms",
          "Helpdesk Systems",
          "HR Systems",
          "Inventory Systems",
          "Databases",
          "Spreadsheets",
          "Email Platforms",
          "Business Dashboards",
          "Web Applications",
          "Mobile Applications",
          "Custom Business Software",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "AI can create value across many industries when it is connected to the right workflow, data, and business problem.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "RPA can support claims workflows, appointment reminders, billing support, patient document routing, reporting, and administrative data updates.",
        image: industry("rpa-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "RPA can support reconciliations, invoice processing, KYC workflows, transaction checks, compliance reporting, and financial document processing.",
        image: industry("finance-2.webp"),
        href: "#",
      },
      {
        title: "Retail & Ecommerce",
        text: "RPA can support order processing, inventory updates, returns, product data management, pricing updates, and customer communication workflows.",
        image: industry("rpa-retail.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "RPA can support production reporting, supplier workflows, quality records, maintenance logs, ERP updates, and inventory checks.",
        image: industry("rpa-manufacturing.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "RPA can support shipment tracking, warehouse updates, route documentation, delivery notifications, vendor records, and freight reporting.",
        image: industry("rpa-logistics.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "RPA can support lease data entry, tenant onboarding, document checks, rent roll updates, reminders, and property reporting.",
        image: industry("rpa-real-estate.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "RPA can support admissions workflows, student records, document collection, scheduling, reporting, and administrative task automation.",
        image: industry("rpa-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "RPA can support document management, client onboarding, billing workflows, report creation, CRM updates, and internal approvals.",
        image: industry("rpa-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft as Your [RPA Development Company]",
    text: "SSA Soft brings software engineering, automation strategy, system integration, and long-term support together to help businesses turn RPA into measurable operational value.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, with 120+ technology professionals and 100+ project deployments.",
      },
      {
        title: "Support Beyond Launch",
        text: "We help monitor, update, optimize, and expand automation as your workflows and systems grow.",
      },
      {
        title: "Controlled and Auditable Automation",
        text: "We design RPA workflows with exception handling, human review, role-based access, activity logs, and clear process controls.",
      },
      {
        title: "Business Value First",
        text: "We focus on processes where automation can create clear value, not just where bots can be added.",
      },
      {
        title: "Built for Real Operations",
        text: "We design RPA solutions around actual workflows, business rules, users, approvals, and system access.",
      },
      {
        title: "Integration-Ready Approach",
        text: "SSA Soft helps connect RPA bots with CRMs, ERPs, accounting tools, ecommerce platforms, databases, APIs, and internal systems.",
      },
    ],
  },
  cta: {
    title: "Ready to Automate Repetitive Business Workflows?",
    text: "Your business processes can move faster with the right automation strategy.\n\nSSA Soft helps you identify the right workflows, build reliable RPA bots, connect systems, and create automation that supports daily operations.",
    button: { label: "Automate Your Business Process", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What is a robotic process automation developer?",
        a: "A robotic process automation developer builds software bots that automate repetitive digital tasks across business systems, applications, documents, and workflows.",
      },
      {
        q: "What are robotic process automation services?",
        a: "Robotic process automation services include consulting, process assessment, bot development, implementation, integration, migration, and support for automated business workflows.",
      },
      {
        q: "What is the top RPA software?",
        a: "Popular RPA tools include UiPath, Microsoft Power Automate, and Automation Anywhere, but the right platform depends on your workflow, systems, budget, and automation goals.",
      },
      {
        q: "Is RPA being replaced by AI?",
        a: "RPA is not being replaced by AI; it is becoming stronger with AI, OCR, NLP, and machine learning for workflows involving documents, emails, forms, and business data.",
      },
      {
        q: "Can RPA work with existing business systems?",
        a: "Yes. RPA bots can work with CRMs, ERPs, accounting software, ecommerce platforms, databases, spreadsheets, dashboards, APIs, and custom business applications.",
      },
    ],
  },
};

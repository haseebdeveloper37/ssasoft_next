import {
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Code,
  GitBranch,
  Lightbulb,
  ListChecks,
  Plug,
  Settings2,
  Workflow,
  Zap,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const workflowAutomation: AiPageContent = {
  path: "/services/ai-development/workflow-automation/",
  meta: {
    title: "Workflow Automation Services | Keep Work Moving | SSA Soft",
    description:
      "Chasing approvals and status updates? SSA Soft's workflow automation services connect your tools, route tasks, and trigger updates. Let's map your process.",
  },
  hero: {
    title: "Workflow Automation [Services]",
    text: "SSA Soft provides workflow automation services that help businesses move tasks, approvals, data, notifications, and updates across teams and systems with less manual effort. Our workflow automation solutions are built around real business processes, helping companies improve visibility, speed, collaboration, and operational control across daily work.",
    cta: { label: "Automate Your Workflow", href: "/contact-us/" },
    cards: [
      { label: "Smart Workflows", icon: Workflow },
      { label: "Task Automation", icon: Zap },
      { label: "Approvals", icon: CheckCircle2 },
      { label: "Process Tracking", icon: ListChecks },
    ],
  },
  why: {
    kicker: "- Why workflow automation",
    title: "Why [Workflow Automation] Matters",
    paragraphs: [
      "As businesses grow, daily work moves through more people, tools, approvals, and follow-ups. Workflow automation gives each step a clear route, owner, trigger, and status. Tasks move forward automatically, approvals reach the right people, and updates flow across connected systems.",
      "For business teams, this means faster approvals, cleaner data, smoother handoffs, better visibility, and stronger control across sales, finance, HR, support, and operations.",
    ],
    card: {
      title: "Connect Your Processes into Smarter Workflows",
      image: "/images/ai-wa-why-card.webp",
      items: [
        "Automated Business Workflows",
        "CRM & ERP Integration",
        "Task & Approval Automation",
        "Real-Time Process Tracking",
      ],
    },
  },
  solutions: {
    kicker: "- Services",
    title: "[Workflow Automation Services] We Provide",
    text: "SSA Soft helps businesses create measurable value from workflow and automation by designing digital workflows that fit real teams, tools, approvals, and business rules.",
    items: [
      {
        title: "Workflow Automation Consulting",
        text: "SSA Soft helps businesses identify the right workflows to automate and define a practical automation roadmap. We review process steps, systems, users, approvals, data flow, and expected business value.",
        icon: Lightbulb,
      },
      {
        title: "Workflow Process Assessment",
        text: "We analyze existing workflows to find where automation can improve task movement, visibility, response time, and process control. This helps your team choose the right starting point before development.",
        icon: ClipboardCheck,
      },
      {
        title: "Custom Workflow Automation Development",
        text: "SSA Soft builds custom workflow automation solutions for business processes that need structured task routing, approvals, notifications, data updates, and reporting.",
        icon: Code,
      },
      {
        title: "Digital Workflow Automation",
        text: "We create digital workflow solutions that move work across software systems, departments, and user roles. This helps teams manage requests, documents, approvals, and updates in a more organized way.",
        icon: Workflow,
      },
      {
        title: "Workflow Integration Services",
        text: "SSA Soft connects automated workflows with CRMs, ERPs, ecommerce platforms, accounting software, helpdesk systems, databases, email tools, dashboards, APIs, and custom applications.",
        icon: Plug,
      },
      {
        title: "Office Workflow Solutions",
        text: "We build office workflow solutions for internal approvals, document routing, employee requests, meeting tasks, finance requests, HR processes, and administrative operations.",
        icon: Building2,
      },
      {
        title: "Automated Workflow Solutions",
        text: "We design automated workflow solutions that trigger actions based on events, rules, forms, status changes, or system updates. This keeps work moving without repeated manual follow-ups.",
        icon: GitBranch,
      },
      {
        title: "Workflow Optimization and Support",
        text: "SSA Soft supports existing workflows with improvements, monitoring, rule updates, system changes, and new automation opportunities as business needs grow.",
        icon: Settings2,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Workflow Automation Process",
    // The live page has no intro line under this heading; this one is written from the page's own copy.
    text: "SSA Soft follows a practical process to map how work moves today, build the right automation, and keep your workflows improving as your business grows.",
    center: {
      title: "Our [Workflow Automation] Process",
      text: "We design workflow automation around real teams, tools, approvals, and business rules.",
    },
    // Same 7-point ring as the other AI pages.
    steps: [
      {
        title: "Understand the Workflow",
        text: "We start by learning how the process works, who is involved, which systems are used, and what outcome the workflow should support.",
        icon: icon("problem-solving.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Map Steps and Rules",
        text: "We define triggers, actions, approvals, conditions, user roles, notifications, data movement, and reporting needs.",
        icon: icon("conditional-rules.svg"),
        size: 36,
        angle: -8,
      },
      {
        title: "Choose the Right Automation Approach",
        text: "We decide whether the workflow needs custom software, low-code automation, API integration, RPA, AI support, or a mix of tools.",
        icon: icon("onboarding.png"),
        size: 40,
        angle: 41,
      },
      {
        title: "Build the Workflow Automation Solution",
        text: "SSA Soft designs and develops the workflow logic, user actions, system connections, dashboards, forms, and automated notifications.",
        icon: icon("software-platform.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Integrate Business Systems",
        text: "We connect the workflow with the required CRMs, ERPs, databases, ecommerce platforms, helpdesk tools, accounting systems, or internal software.",
        icon: icon("puzzle-1.png"),
        size: 38,
        angle: 139,
      },
      {
        title: "Test and Launch",
        text: "We test the workflow with real scenarios, user roles, approvals, data updates, edge cases, and reporting needs before launch.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 188,
      },
      {
        title: "Improve and Scale",
        text: "After launch, we support workflow improvements, new rules, additional integrations, reporting updates, and process expansion.",
        icon: icon("scale.svg"),
        size: 36,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[Workflow Automation Capabilities, Tools,] and [Integrations]",
    text: "The right workflow automation solution depends on your process, systems, users, approvals, data, security needs, and scale goals.",
    groups: [
      {
        title: "Workflow Automation Capabilities",
        cols: 4,
        items: [
          "Task Routing",
          "Approval Workflows",
          "Status Tracking",
          "Rule-Based Automation",
          "Form-Based Workflows",
          "User Role Management",
          "Exception Handling",
          "Notification Automation",
          "Data Movement",
          "Document Routing",
          "SLA Tracking",
          "Dashboard Updates",
          "Workflow Reporting",
          "Audit Trail Support",
        ],
      },
      {
        title: "Tools and Platforms",
        cols: 2,
        // The live list also repeats "Exception Handling" and "Workflow Reporting" here; they are capabilities, not tools.
        items: [
          "Microsoft Power Automate",
          "Zapier",
          "n8n",
          "Monday.com",
          "Salesforce Flow",
          "ServiceNow Workflows",
          "Python",
          "Azure Logic Apps",
          "Make",
          "Airtable",
          "HubSpot Workflows",
          "Jira Automation",
          "APIs",
          "SQL Databases",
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
          "Mobile Applications",
          "Inventory Systems",
          "Databases",
          "Spreadsheets",
          "Email Platforms",
          "Business Dashboards",
          "Web Applications",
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
        text: "Workflow automation can support appointment workflows, document routing, billing requests, patient communication, reporting, and administrative approvals.",
        image: industry("wa-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Automated workflows can support invoice approvals, compliance tasks, customer requests, transaction reviews, reporting, and internal finance operations.",
        image: industry("ia-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail & Ecommerce",
        text: "Workflow automation can support order updates, inventory workflows, returns, customer notifications, supplier tasks, and fulfillment tracking.",
        image: industry("wa-retail.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Digital workflow solutions can support production requests, maintenance workflows, quality checks, inventory updates, and operational reporting.",
        image: industry("wa-manufacturing.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Automated workflows can support shipment updates, vendor communication, dispatch tasks, delivery notifications, and warehouse coordination.",
        image: industry("wa-logistics.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Workflow automation can support tenant requests, document approvals, lead routing, property updates, maintenance tasks, and reporting.",
        image: industry("wa-real-estate.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Workflow automation can support admissions, student records, scheduling, document collection, approvals, and administrative communication.",
        image: industry("wa-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Workflow automation can support client onboarding, project tasks, document approvals, billing workflows, CRM updates, and internal operations.",
        image: industry("wa-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft for [Workflow Automation Services]",
    text: "SSA Soft combines software engineering, automation strategy, integrations, and long-term support to help businesses build workflow automation solutions that work inside real operations.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, with 120+ technology professionals and 100+ project deployments.",
      },
      {
        title: "Support After Launch",
        text: "We help monitor, improve, update, and scale workflows as your teams, systems, and business needs grow.",
      },
      {
        title: "Clear Visibility and Control",
        text: "Our workflow solutions can include dashboards, task status, approvals, notifications, audit trails, and performance insights.",
      },
      {
        title: "Process-First Thinking",
        text: "We design automation around real workflows, business rules, approvals, users, and daily operations.",
      },
      {
        title: "Custom Software and Integration Expertise",
        text: "We build workflow automation with custom software, dashboards, cloud systems, APIs, CRMs, ERPs, and other business tools.",
      },
      {
        title: "Flexible Automation Approach",
        text: "SSA Soft can build custom workflows, low-code automations, API-based integrations, RPA-supported workflows, and AI-enhanced automation.",
      },
    ],
  },
  cta: {
    title: "Ready to Connect Your Business Workflows?",
    text: "Your teams can move faster when tasks, approvals, data, and systems work together. SSA Soft helps businesses plan, build, and integrate workflow automation services that create smoother operations, clearer visibility, and measurable business value.",
    button: { label: "Automate Your Workflow", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What are workflow automation services?",
        a: "Workflow automation services help businesses design, build, and integrate automated workflows that move tasks, approvals, notifications, data, and updates across people and systems.",
      },
      {
        q: "What is an example of workflow automation?",
        a: "A simple example is a lead form that automatically adds a contact to CRM, assigns a sales rep, sends a follow-up email, creates a task, and updates a dashboard.",
      },
      {
        q: "How is workflow automation different from RPA?",
        a: "Workflow automation manages the movement of work through steps, approvals, and systems. RPA performs repetitive computer actions such as data entry, file movement, and system updates.",
      },
      {
        q: "Can workflow automation connect with existing software?",
        a: "Yes. Workflow automation can connect with CRMs, ERPs, ecommerce platforms, accounting systems, helpdesk tools, HR systems, databases, APIs, and custom business applications.",
      },
      {
        q: "Which businesses need workflow automation services?",
        a: "Workflow automation services are useful for businesses that manage repeated approvals, task routing, customer requests, internal operations, document workflows, reporting, or multi-system processes.",
      },
      {
        q: "Can SSA Soft build custom workflow automation solutions?",
        a: "Yes. SSA Soft can build custom workflow automation solutions around your business rules, user roles, approval paths, system integrations, dashboards, and reporting needs.",
      },
      {
        q: "What is digital workflow automation?",
        a: "Digital workflow automation means using software to move tasks, information, approvals, and updates through a business process without relying on repeated manual follow-ups.",
      },
      {
        q: "Can workflow automation include AI?",
        a: "Yes. Workflow automation can include AI, RPA, OCR, NLP, or machine learning when a workflow needs document reading, message understanding, data extraction, or decision support.",
      },
    ],
  },
};

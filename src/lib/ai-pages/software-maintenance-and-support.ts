import {
  Activity,
  Bug,
  Gauge,
  Headphones,
  LifeBuoy,
  Lock,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const softwareMaintenanceAndSupport: AiPageContent = {
  path: "/services/custom-software-development/software-maintenance-and-support/",
  meta: {
    title: "Software Maintenance and Support Services | Beyond Bugs",
    description:
      "Post-launch problems piling up? SSA Soft's software maintenance and support services cover bug fixes, updates and app improvements. Discuss your support needs.",
  },
  hero: {
    title: "Software Maintenance [and Support Services]",
    text: "SSA Soft provides software maintenance and support services for businesses that need stable, secure, and continuously improving applications. We resolve technical issues, update software components, improve performance, monitor system health, and support changing business requirements. Whether your software was developed by SSA Soft or another provider, our team helps protect its reliability, usability, and long-term business value.",
    cta: { label: "Get Technical Support", href: "/contact-us/" },
    cards: [
      { label: "Monitoring", icon: Activity },
      { label: "Bug Fixes", icon: Bug },
      { label: "Optimization", icon: Gauge },
      { label: "Support", icon: Headphones },
    ],
  },
  why: {
    kicker: "- Why Software Maintenance",
    title: "[Why Software Maintenance] Is Essential for Business Continuity",
    paragraphs: [
      "Businesses depend on software to manage operations, serve customers, process data, and support daily decisions. Without regular maintenance, that software can become less secure, less reliable, and more expensive to operate.",
      "SSA Soft's software maintenance and support services help protect business continuity, system performance, user trust, and existing technology investments. Our team helps reduce unplanned downtime, manage technical debt, maintain compatibility, and prepare applications for future updates and growth. For businesses that rely on digital systems, ongoing maintenance is not optional support—it is essential for stable operations and long-term software value.",
    ],
    card: {
      title: "Optimize Your Software for Long-Term Performance",
      image: "/images/sms-why-card.webp",
      items: ["Continuous Improvements", "Performance Optimization", "Security Monitoring", "Ongoing Enhancements"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Maintenance and Support Built] Around Real System Needs",
    items: [
      {
        title: "Corrective Maintenance",
        text: "We investigate software defects, identify root causes, and resolve functional issues that affect users, workflows, or system reliability.",
        icon: Wrench,
      },
      {
        title: "Adaptive Maintenance",
        text: "We update applications when operating systems, browsers, APIs, databases, cloud platforms, or third-party services change.",
        icon: RefreshCw,
      },
      {
        title: "Preventive Maintenance",
        text: "Our team reviews code, dependencies, logs, and infrastructure to reduce future failures, security risks, and technical debt.",
        icon: ShieldCheck,
      },
      {
        title: "Performance Optimization",
        text: "We identify slow processes, database bottlenecks, inefficient code, and infrastructure issues that affect application speed and stability.",
        icon: Gauge,
      },
      {
        title: "Security and Version Updates",
        text: "We apply approved patches, update frameworks and dependencies, strengthen access controls, and address identified vulnerabilities.",
        icon: Lock,
      },
      {
        title: "Application Support and Enhancements",
        text: "SSA Soft provides ongoing application maintenance and support, including troubleshooting, minor feature improvements, integration updates, and technical assistance.",
        icon: LifeBuoy,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Software Maintenance and Support Process",
    text: "SSA Soft follows a controlled process to understand the existing system before making changes. Each issue is assessed, prioritized, tested, and released carefully to protect application stability and business continuity.",
    center: {
      title: "Our [Software Maintenance\nand Support] Process",
      text: "SSA Soft follows a controlled process to understand the existing system before making changes. Each issue is assessed, prioritized, tested, and released carefully to protect application stability and business continuity.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Application Assessment",
        text: "We review the software, architecture, codebase, infrastructure, integrations, documentation, and current support concerns.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Access and Knowledge Transfer",
        text: "Our team collects technical access, deployment information, known issues, system dependencies, and available documentation.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Risk and Issue Prioritization",
        text: "We classify bugs, security concerns, performance problems, and operational risks according to urgency and business impact.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Maintenance Planning",
        text: "We define the support scope, responsibilities, communication process, release approach, priorities, and expected response requirements.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Fixes and Improvements",
        text: "Our engineers resolve approved issues, update dependencies, optimize performance, and implement required improvements.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Testing and Controlled Release",
        text: "Every change is tested before deployment to reduce regression risks and protect business continuity.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Monitoring and Ongoing Support",
        text: "We monitor system health, investigate recurring issues, maintain documentation, and recommend future preventive actions.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies and Platforms] We Support",
    text: "Our software development and support capabilities cover modern web, mobile, cloud, API, and enterprise environments. The final support scope is confirmed after reviewing the existing codebase, infrastructure, dependencies, and integrations.",
    // Two rows of half-width cards, then one full-width card with its four items on a single row.
    groups: [
      { title: "Web and Frontend", cols: 2, items: ["React", "Angular", "JavaScript", "WordPress"] },
      { title: "Backend Development", cols: 2, items: ["Python", "Java", "PHP", "Laravel"] },
      { title: "Mobile Applications", cols: 2, items: ["Flutter", "React Native", "Android", "iOS"] },
      {
        title: "Cloud and Infrastructure",
        cols: 2,
        items: ["AWS", "Kubernetes", "CI/CD Environments", "Cloud-Hosted Applications"],
      },
      {
        title: "APIs and Integrations",
        cols: 4,
        items: ["REST APIs", "Third-Party Integrations", "Postman", "CRM and ERP Connections"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Application Maintenance and Support] Across Business Environments",
    text: "Different industries depend on software in different ways. Our maintenance approach considers each system's users, workflows, data requirements, operational risks, and business impact before support priorities are defined.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    // The live cards show each image one card too early (SaaS shows the healthcare image, and so on);
    // each industry gets its own image here.
    items: [
      {
        title: "SaaS and Technology",
        text: "Ongoing maintenance for subscription platforms, dashboards, multi-tenant applications, and cloud products.",
        image: industry("lam-saas.png"),
        href: "#",
      },
      {
        title: "Healthcare",
        text: "Support for patient platforms, operational systems, portals, integrations, and healthcare applications.",
        image: industry("healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance and FinTech",
        text: "Maintenance for financial platforms, payment workflows, reporting systems, and customer applications.",
        image: industry("finance.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Support for online stores, inventory systems, marketplaces, payment integrations, and order workflows.",
        image: industry("retail.webp"),
        href: "#",
      },
      {
        title: "Logistics and Transportation",
        text: "Support for tracking systems, fleet platforms, scheduling tools, and operational dashboards.",
        image: industry("logistics-2.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Maintenance for inventory, production, reporting, automation, and internal business systems.",
        image: industry("manufacturing-2.webp"),
        href: "#",
      },
      {
        title: "Education",
        text: "Support for learning platforms, student portals, assessment systems, and administration software.",
        image: industry("educations.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Maintenance for client portals, booking systems, document workflows, and internal applications.",
        image: industry("professional-services.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [Software Maintenance and Support?]",
    text: "Maintaining existing software requires more than fixing visible errors. It requires technical understanding, controlled releases, security awareness, and a team capable of supporting the complete application environment.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Support for Continuous Improvement",
        text: "Beyond fixing issues, we help improve maintainability, performance, usability, and future development readiness.",
      },
      {
        title: "Controlled Testing and Deployment",
        text: "Changes are reviewed and tested before release to reduce disruption and regression risks.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, supported by 120+ technology professionals and more than 100 project deployments.",
      },
      {
        title: "Structured Application Assessment",
        text: "We review the complete technical environment before recommending fixes or support priorities.",
      },
      {
        title: "Root-Cause Problem Solving",
        text: "Our team focuses on why an issue occurred, not only on temporarily removing the visible symptom.",
      },
      {
        title: "Security and Performance Focus",
        text: "Maintenance decisions consider application stability, data protection, response time, compatibility, and long-term reliability.",
      },
    ],
  },
  cta: {
    title: "Protect the Software Your Business Relies On",
    text: "Recurring bugs, outdated dependencies, slow performance, and unresolved security risks can gradually affect users, operations, and revenue. SSA Soft can assess your existing application, identify the most critical maintenance priorities, and recommend a practical support plan based on your technology, business impact, and long-term needs. Get the technical continuity required to keep your software stable, secure, and ready for future improvements.",
    button: { label: "Get Technical Support", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Can SSA Soft maintain software developed by another company?",
        a: "Yes. We first review the codebase, architecture, documentation, infrastructure, and dependencies before confirming the support scope and takeover plan.",
      },
      {
        q: "What is included in software maintenance and support services?",
        a: "The scope may include bug fixes, security updates, dependency upgrades, performance improvements, monitoring, integration support, troubleshooting, and minor enhancements.",
      },
      {
        q: "Do you provide ongoing monthly software maintenance?",
        a: "Yes. Support can be structured around agreed monthly requirements, prioritized tasks, system monitoring, and planned software updates.",
      },
      {
        q: "Can maintenance include new features?",
        a: "Yes. Minor improvements may be handled within maintenance. Larger features are assessed separately to protect the stability and scope of the support engagement.",
      },
      {
        q: "How do you handle urgent software issues?",
        a: "We first assess the business impact, identify the affected systems, investigate the root cause, and apply a tested resolution according to the agreed support process.",
      },
    ],
  },
};

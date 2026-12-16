import {
  AppWindow,
  Database,
  Layers,
  Layout,
  LayoutDashboard,
  MonitorSmartphone,
  Newspaper,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const webDevelopment: AiPageContent = {
  path: "/services/web-development/",
  meta: {
    title: "Web Development Services | From Sites to Platforms",
    description:
      "Need a website or custom web platform? SSA Soft's web development services bring UX, front-end and back-end engineering together. Tell us what you're building.",
  },
  hero: {
    title: "Web Development [Services]",
    text: "SSA Soft designs and develops fast, secure, and user-focused websites and web applications. From strategy and UX/UI design to front-end development, backend systems, CMS platforms, integrations, testing, deployment, and ongoing support, we create web solutions around your customers, internal workflows, content needs, and long-term business goals.",
    cta: { label: "Start Your Web Project", href: "/contact-us/" },
    // The live cards (Strategy, Architecture, Technology, Transformation) are copied from the
    // Software Development Consulting page; these reflect web development instead.
    cards: [
      { label: "Responsive Design", icon: MonitorSmartphone },
      { label: "Front-End", icon: Layout },
      { label: "Back-End", icon: Server },
      { label: "Security", icon: ShieldCheck },
    ],
  },
  why: {
    kicker: "- Why Web Development Matters",
    title: "Why [Professional Web Development Matters for] Business Performance",
    paragraphs: [
      "A website is often where potential customers evaluate a business, compare services, submit inquiries, purchase products, and access important information. It may also support employee workflows, customer accounts, bookings, reporting, and communication.",
      "SSA Soft's web development services connect these user needs with reliable technology and business systems. A professionally developed website can improve credibility, simplify important actions, support content management, protect sensitive information, and remain usable across devices. It also provides a stronger technical foundation for future integrations, marketing initiatives, service expansion, and changing customer expectations.",
    ],
    // The live card ("Build a Smarter Software Strategy" with consulting items) is copied from the
    // Software Development Consulting page; the image is the same file, the text is web-specific.
    card: {
      title: "Build Fast, Secure Websites That Grow With You",
      image: "/images/sdc-why-card.webp",
      items: ["Custom Website Development", "Web Application Development", "CMS and WordPress", "Responsive Design"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[End-to-End] Web Development Services",
    text: "We support the complete web development lifecycle, from defining the right solution to deployment and continued improvement. Every service is shaped around users, business functionality, content requirements, integrations, security, and future growth.",
    items: [
      {
        title: "Custom Website Development",
        text: "We create responsive business and corporate websites with tailored layouts, functionality, content structures, and integrations aligned with the brand and customer journey.",
        icon: AppWindow,
      },
      {
        title: "Web Application Development",
        text: "SSA Soft develops portals, dashboards, SaaS applications, booking systems, account platforms, and custom web-based tools for customers, employees, and business partners.",
        icon: LayoutDashboard,
      },
      {
        title: "Front-End Web Development",
        text: "Our developers build responsive and accessible interfaces that work across modern browsers, screen sizes, and devices while supporting clear navigation and user interactions.",
        icon: Layout,
      },
      {
        title: "Back-End Web Development",
        text: "We develop server-side logic, databases, authentication systems, administrative functions, APIs, and integrations that power secure and reliable web experiences.",
        icon: Database,
      },
      {
        title: "Full-Stack Web Development",
        text: "SSA Soft combines front-end interfaces and backend engineering to deliver complete web solutions with coordinated architecture, functionality, data management, and deployment.",
        icon: Layers,
      },
      {
        title: "CMS and WordPress Development",
        text: "We develop and customize content management systems that allow authorized teams to update pages, publish content, manage media, and maintain information without changing code.",
        icon: Newspaper,
      },
      {
        title: "Web Portal Development",
        text: "Our team creates secure customer, employee, supplier, and partner portals that centralize information, services, documents, communication, and business workflows.",
        icon: Users,
      },
      {
        title: "Website Modernization and Integration",
        text: "We improve outdated websites through redesign, code modernization, CMS migration, performance improvements, API integration, security updates, and functionality enhancements.",
        icon: RefreshCw,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Web Development Process",
    text: "Our process aligns business goals, user experience, content, engineering, and quality assurance. Each stage creates a clear output before the project moves forward.",
    center: {
      title: "Our [Web Development] Process",
      text: "Our process aligns business goals, user experience, content, engineering, and quality assurance. Each stage creates a clear output before the project moves forward.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery and Business Requirements",
        text: "We identify the website's users, purpose, required actions, content needs, integrations, current challenges, and measurable business objectives.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Scope and Technical Planning",
        text: "Our team defines functionality, platform requirements, architecture, CMS needs, data flows, security considerations, and the delivery roadmap.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Information Architecture and UX/UI Design",
        text: "We organize pages, navigation, user journeys, wireframes, and interface designs so visitors can find information and complete important tasks efficiently.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Front-End and Back-End Development",
        text: "Developers build the user interface, business logic, databases, administrative functionality, and required integrations in planned delivery cycles.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Content and System Integration",
        text: "We configure the CMS and connect APIs, CRM platforms, payment services, analytics tools, databases, and other approved business systems.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Testing and Quality Review",
        text: "The website is tested for functionality, usability, responsiveness, browser compatibility, performance, security, accessibility, and search-engine accessibility.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Deployment and Continued Improvement",
        text: "After controlled launch, we support monitoring, issue resolution, software updates, performance improvements, content changes, and future functionality.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [Web Solutions]",
    text: "We select technologies according to the website's functionality, content needs, integrations, security, performance expectations, internal capabilities, and long-term maintenance requirements.",
    // Row 1: two half cards. Row 2: two quarter cards + one half card.
    groups: [
      { title: "Front-End Development", cols: 2, items: ["React", "Angular", "JavaScript", "HTML5", "CSS3"] },
      { title: "Back-End Development", cols: 2, items: ["PHP", "Laravel", "Python", "Java"] },
      { title: "CMS Platforms", cols: 1, items: ["WordPress", "Custom Content Management Systems"] },
      { title: "Cloud and DevOps", cols: 1, items: ["AWS", "Kubernetes", "CI/CD Environments", "Cloud Deployment"] },
      {
        title: "APIs and Integrations",
        cols: 2,
        items: ["REST APIs", "Postman", "CRM and ERP Integrations", "Payment Gateways", "Third-Party Platforms"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Web Development Solutions for] Different Business Environments",
    text: "Every industry has different users, content, workflows, integrations, and operational risks. SSA Soft adapts its development approach to the environment in which the website or application will operate.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Patient portals, provider platforms, appointment systems, informational websites, secure forms, and healthcare integrations.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Customer platforms, financial dashboards, onboarding workflows, payment functionality, account services, and reporting tools.",
        image: industry("si-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Product websites, customer accounts, order workflows, payment integrations, catalog management, and connected commerce experiences.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Marketing websites, subscription platforms, customer portals, dashboards, product documentation, and account-management systems.",
        image: industry("wd-saas.png"),
        href: "#",
      },
      {
        title: "Manufacturing and Operations",
        text: "Corporate websites, supplier portals, inventory visibility, operational dashboards, field tools, and connected business systems.",
        image: industry("rn-manufacturing.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Shipment portals, booking platforms, tracking dashboards, customer communication, scheduling, and operational reporting.",
        image: industry("rn-logistics.webp"),
        href: "#",
      },
      {
        title: "Education and Training",
        text: "Institutional websites, student portals, course platforms, learning resources, assessments, and administrative tools.",
        image: industry("wa-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Corporate websites, client portals, appointment systems, document workflows, case management, and lead-generation platforms.",
        image: industry("wa-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [Web Development]",
    text: "A dependable web solution requires more than an attractive interface. It needs clear requirements, maintainable engineering, content control, secure integrations, structured testing, and support after launch.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Support Beyond Initial Deployment",
        text: "SSA Soft can continue supporting updates, issue resolution, integrations, security improvements, performance optimization, and future functionality after launch.",
      },
      {
        title: "Integration and Content Control",
        text: "Websites can be connected with CRM, ERP, payment, analytics, and other business systems while giving authorized teams practical control over website content.",
      },
      {
        title: "Performance, Accessibility, and Security Focus",
        text: "We consider loading performance, responsive behaviour, accessible interfaces, secure data handling, and input validation throughout development—not only before launch.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered technology company with capabilities across web, mobile, custom software, AI, cloud infrastructure, UX/UI, QA, and enterprise integrations.",
      },
      {
        title: "Business-First Discovery",
        text: "We begin with users, workflows, business goals, content responsibilities, and required outcomes before recommending a platform or technology stack.",
      },
      {
        title: "Complete Front-End and Back-End Capability",
        text: "Our multidisciplinary team can manage interfaces, backend logic, databases, APIs, cloud environments, testing, and deployment as one coordinated solution.",
      },
    ],
  },
  cta: {
    title: "Build a Website That Supports the Next Stage of Your Business",
    text: "Whether you need a new corporate website, a custom web application, a customer portal, or a complete rebuild of an outdated platform, SSA Soft can help define the right structure, functionality, technology, and delivery plan. Start with a focused discussion about your users, content, integrations, and business objectives.",
    button: { label: "Start Your Web Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What is the difference between a website and a web application?",
        a: "A website primarily presents information and supports actions such as inquiries or purchases. A web application normally provides more complex functionality, such as customer accounts, dashboards, workflow management, reporting, or data processing.",
      },
      {
        q: "Can SSA Soft redesign or rebuild an existing website?",
        a: "Yes. We can assess the current design, codebase, CMS, content, performance, integrations, security, and technical limitations before recommending redesign, migration, modernization, or complete redevelopment.",
      },
      {
        q: "Can our internal team manage the website content?",
        a: "Yes. We can implement WordPress, another suitable CMS, or a custom content-management system so authorized users can update pages, publish content, and manage media.",
      },
      {
        q: "Can the website connect with our existing systems?",
        a: "Yes. Web solutions can integrate with APIs, CRM and ERP systems, payment gateways, analytics tools, databases, cloud platforms, and other internal or third-party services.",
      },
      {
        q: "Will the website be optimized for performance and search engines?",
        a: "We build responsive, crawlable, and technically structured websites while considering page performance, content accessibility, URLs, links, metadata capabilities, and mobile usability. Rankings still depend on content, competition, authority, and continued SEO work.",
      },
      {
        q: "Do you provide maintenance after the website is launched?",
        a: "Yes. Ongoing support may include issue resolution, security and dependency updates, content assistance, performance improvements, integration support, monitoring, and planned enhancements.",
      },
    ],
  },
};

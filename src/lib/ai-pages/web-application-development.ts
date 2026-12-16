import {
  Building2,
  Cloud,
  Code2,
  LayoutDashboard,
  Network,
  RefreshCw,
  Smartphone,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const webApplicationDevelopment: AiPageContent = {
  path: "/services/web-development/web-application-development/",
  meta: {
    title: "Web Application Development Services | Tools Teams Use",
    description:
      "Need a customer portal or internal tool? SSA Soft's web application development services build dashboards and browser-based apps. Share your requirements.",
  },
  hero: {
    title: "Web Application [Development Services]",
    text: "Turn complex workflows and digital ideas into secure, scalable applications built around how your users and business actually work. SSA Soft provides web application development services for businesses creating customer platforms, enterprise applications, portals, and other interactive web-based solutions. Our team combines user experience, frontend and backend engineering, APIs, databases, integrations, and cloud technologies to build applications that remain reliable as requirements evolve. Whether you need a new product or want to improve an existing application, we develop around your business goals, users, and long-term technical requirements.",
    cta: { label: "Discuss Your Web Application Project", href: "/contact-us/" },
    cards: [
      { label: "Custom Solutions", icon: Code2 },
      { label: "Architecture", icon: Network },
      { label: "Scalable Systems", icon: TrendingUp },
      { label: "Cloud Ready", icon: Cloud },
    ],
  },
  why: {
    kicker: "- Why Web Application Development?",
    title: "When [Your Business Needs More Than] a Standard Website",
    paragraphs: [
      // The live paragraph is scrambled (its second sentence is pasted into the middle of the first,
      // splitting "complete" into "co … Complete"); the sentences are restored to their intended order.
      "A website primarily presents information, while a web application allows users to complete workflows, manage data, access personalized features, and interact with business systems. Custom web application development gives businesses greater control over these experiences when standard websites or off-the-shelf tools cannot support their operational requirements.",
      "The right web application solution should solve a defined business problem rather than simply add more features. By connecting users, workflows, data, and existing systems in one application, businesses can automate repetitive processes, improve customer experiences, centralize information, and create digital platforms that can evolve as requirements change.",
    ],
    card: {
      title: "Build Powerful Web Applications for Your Business",
      image: "/images/wapp-why-card.webp",
      items: ["Custom Applications", "Scalable Architecture", "Secure Development", "Seamless Integration"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Web Application Development Services] We Provide",
    text: "SSA Soft provides custom web application development services for new digital products, enterprise platforms, customer experiences, and existing applications that need modernization.",
    items: [
      {
        title: "Custom Web Application Development",
        text: "Build web applications around your specific workflows, users, business logic, and integrations instead of adapting operations to restrictive off-the-shelf software.",
        icon: Code2,
      },
      {
        title: "Enterprise Web Application Development",
        text: "Develop scalable enterprise web applications for complex workflows, internal operations, data management, collaboration, and business processes across departments and user groups.",
        icon: Building2,
      },
      {
        title: "Web Portal Development",
        text: "Create customer, employee, partner, vendor, or self-service portals that provide secure access to information, services, workflows, and personalized functionality.",
        icon: LayoutDashboard,
      },
      {
        title: "Customer-Facing Web Applications",
        text: "Build intuitive web applications that help customers manage accounts, access services, complete transactions, submit information, and interact with your business online.",
        icon: Users,
      },
      {
        title: "Progressive Web App Development",
        text: "Develop responsive progressive web applications that combine browser accessibility with app-like functionality for consistent experiences across desktop and mobile devices.",
        icon: Smartphone,
      },
      {
        title: "Web App Modernization & Integration",
        text: "Upgrade outdated applications, improve architecture, and connect existing web apps with APIs, databases, cloud platforms, and third-party business systems.",
        icon: RefreshCw,
      },
      {
        title: "Web Application Support & Maintenance",
        text: "Keep applications reliable after launch through updates, issue resolution, performance improvements, security maintenance, and enhancements as business requirements evolve.",
        icon: Wrench,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our Web Application Development Process",
    text: "Our web app development process connects business requirements, user experience, architecture, engineering, testing, and deployment to create applications built for real-world use.",
    center: {
      title: "Our [Web Application Development] Process",
      text: "Connecting business requirements, user experience, architecture, engineering, testing, and deployment for real-world use.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery & Requirements Analysis",
        text: "We define business goals, user needs, workflows, functionality, integrations, technical constraints, and success requirements before development begins.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Product Planning & Architecture",
        text: "We translate requirements into application architecture, feature priorities, data flows, technology decisions, and a practical development roadmap.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "UX/UI Design & Prototyping",
        text: "We structure user journeys, screens, navigation, and interactive prototypes to validate how users will complete important tasks before full development.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Frontend & Backend Development",
        text: "Our developers build responsive user interfaces, server-side functionality, application logic, databases, authentication, and other core web application components.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "API & System Integration",
        text: "We connect the application with required APIs, third-party platforms, databases, payment systems, CRMs, ERPs, and other business technologies.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Quality, Security & Performance Testing",
        text: "We test functionality, usability, integrations, responsiveness, security, and application performance to identify issues before production release.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Deployment, Support & Improvement",
        text: "After deployment, we support monitoring, updates, optimization, new functionality, and ongoing improvements as users and business requirements evolve.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [Web Application Development]",
    text: "Our web application development services use technologies selected according to application requirements, architecture, scalability, security, and long-term maintainability rather than following technology trends without context.",
    // Row 1: two quarter cards + one half card. Row 2: one full-width card.
    groups: [
      { title: "Frontend", cols: 1, items: ["React", "Angular"] },
      { title: "Backend", cols: 1, items: ["Python", "Java", "PHP", "Laravel"] },
      { title: "Cloud & DevOps", cols: 2, items: ["AWS", "Docker", "Kubernetes", "Cloud Infrastructure"] },
      {
        title: "Data & Application Architecture",
        cols: 3,
        items: [
          "SQL and NoSQL Databases",
          "REST APIs",
          "API Integrations",
          "Authentication and Access Control",
          "Scalable Application Architecture",
          "CI/CD and Deployment Workflows",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Our web application solutions can support businesses across industries where users, workflows, data, and digital services need to work together efficiently.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Build patient portals, internal platforms, workflow applications, and healthcare web solutions that make information and services easier to access and manage.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Develop secure web applications for financial workflows, dashboards, account management, reporting, customer services, and data-driven operations.",
        image: industry("si-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Create customer portals, ecommerce applications, order workflows, account experiences, inventory tools, and web-based systems that connect digital commerce operations.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Build interactive platforms, dashboards, subscription experiences, account areas, and web applications that support evolving digital products and users.",
        image: industry("ml-saas.png"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Create property platforms, customer portals, management applications, dashboards, and workflow solutions for real estate businesses and their users.",
        image: industry("lam-real-estate.png"),
        href: "#",
      },
      {
        title: "Logistics & Operations",
        text: "Build applications that centralize operational data, automate workflows, track activity, connect systems, and help teams manage complex business processes.",
        image: industry("rn-logistics.webp"),
        href: "#",
      },
      {
        title: "Education & eLearning",
        text: "Develop learning platforms, student portals, assessments, administrative systems, content applications, and web-based tools for educators and learners.",
        image: industry("wa-education.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft as Your [Web App Development Company?]",
    text: "Choosing a web app development company means finding a technology partner that understands the business problem as well as the code required to solve it.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Agile Delivery & Ongoing Support",
        text: "Iterative development enables regular feedback and refinement, while ongoing support helps the application continue evolving after its initial release.",
      },
      {
        title: "Security & Integration Focus",
        text: "Authentication, data access, APIs, integrations, and application security are considered throughout development rather than treated only as launch-stage concerns.",
      },
      {
        title: "Scalable & Maintainable Architecture",
        text: "We structure web applications to support future users, features, integrations, and development without introducing unnecessary technical complexity from the beginning.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft brings capabilities across web development, custom software, cloud infrastructure, AI, integrations, and enterprise technology to support applications beyond the initial build.",
      },
      {
        title: "Business-First Discovery",
        text: "We begin with users, workflows, business goals, existing systems, and operational requirements before deciding which technologies or features should be implemented.",
      },
      {
        title: "End-to-End Web App Engineering",
        text: "Our team connects UX/UI, frontend development, backend systems, databases, APIs, integrations, testing, and deployment within one coordinated development process.",
      },
    ],
  },
  cta: {
    title: "Ready to Build a Web Application Around Your Business?",
    text: "Your web application should make important work easier—not create another system your users need to work around.\n\nWhether you are developing a new digital product, replacing manual workflows, building a customer portal, or modernizing an existing application, SSA Soft can help turn your requirements into a practical, scalable web solution.",
    button: { label: "Discuss Your Web Application Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How much does custom web application development cost?",
        a: "The cost depends on application complexity, features, UX/UI requirements, integrations, architecture, security, and development scope. A reliable estimate requires reviewing the actual business and technical requirements first.",
      },
      {
        q: "How long does it take to develop a web application?",
        a: "A focused MVP may take considerably less time than a complex enterprise platform. Timelines depend on functionality, number of user workflows, integrations, design requirements, testing, and existing systems.",
      },
      {
        q: "What is the difference between a website and a web application?",
        a: "A website mainly delivers content, while a web application enables users to perform interactive tasks such as managing accounts, processing data, completing workflows, or using personalized functionality.",
      },
      {
        q: "When should a business choose a custom web app instead of off-the-shelf software?",
        a: "Custom development makes sense when standard software cannot adequately support your workflows, integrations, user experience, data requirements, or long-term product plans without significant compromises.",
      },
      {
        q: "Can a web application work on mobile devices?",
        a: "Yes. Responsive web applications can adapt to smartphones, tablets, and desktops through a browser, while progressive web apps can provide additional app-like capabilities where project requirements justify them.",
      },
    ],
  },
};

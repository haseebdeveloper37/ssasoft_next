import {
  Blocks,
  Gauge,
  Newspaper,
  Plug,
  Puzzle,
  RefreshCw,
  Wrench,
  Palette,
  Globe,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const wordpressDevelopment: AiPageContent = {
  path: "/services/web-development/wordpress-development/",
  meta: {
    title: "WordPress Development Services | Content You Control | SSA Soft",
    description:
      "Need more control over your website? SSA Soft's WordPress development services deliver custom builds, flexible editing, and tailored features. Let's talk.",
  },
  hero: {
    title: "WordPress Development [Services]",
    text: "Build a WordPress website around your business, not the limits of a prebuilt theme. SSA Soft provides WordPress development services for custom websites, themes, plugins, integrations, migrations, and performance improvements. Our WordPress web development services keep your website fast, manageable, and flexible, so your team can update content easily and scale with confidence.",
    cta: { label: "Discuss Your WordPress Project", href: "/contact-us/" },
    cards: [
      { label: "Theme Engineering", icon: Palette },
      { label: "Plugin Solutions", icon: Puzzle },
      { label: "Content Management", icon: Newspaper },
      { label: "Site Optimization", icon: Gauge },
    ],
  },
  why: {
    kicker: "- Why WordPress Development?",
    // The live heading reads "When Website Needs More Than a Theme and Plugins"; "Your" is restored.
    title: "When [Your Website Needs More Than a] Theme and Plugins",
    paragraphs: [
      "WordPress provides a flexible foundation, but the quality of the final website depends on how it is designed, developed, and configured. Too many overlapping plugins, rigid templates, or poorly planned content structures can make a site slower, harder to manage, and increasingly difficult to maintain as requirements grow.",
      "Professional WordPress web development services help align the CMS with your actual business needs. The right approach balances native WordPress capabilities, carefully selected plugins, and custom development so visitors get a reliable experience while editors can manage content without depending on developers for every routine update.",
    ],
    card: {
      title: "Build High-Performance WordPress Websites",
      image: "/images/wp-why-card.webp",
      items: ["Custom Websites", "Custom Themes", "Plugin Development", "SEO Optimization"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[WordPress Development Services] We Provide",
    text: "SSA Soft provides custom WordPress development services for businesses building new websites, extending existing functionality, integrating business systems, or improving established WordPress platforms.",
    items: [
      {
        title: "Custom WordPress Website Development",
        text: "Build a WordPress website around your brand, content structure, user journeys, and business requirements instead of adapting everything to a restrictive prebuilt template.",
        icon: Globe,
      },
      {
        title: "Custom Theme & Gutenberg Development",
        text: "Create responsive WordPress themes, reusable blocks, templates, and editor components that give your website a consistent design while keeping everyday content updates manageable.",
        icon: Blocks,
      },
      {
        title: "Custom Plugin Development",
        text: "Develop purpose-built WordPress functionality when existing plugins cannot reliably support a specific workflow, feature, or business requirement without unnecessary dependencies.",
        icon: Puzzle,
      },
      {
        title: "WordPress API & Third-Party Integrations",
        text: "Connect WordPress with CRMs, marketing platforms, analytics tools, forms, business systems, and external applications through APIs and appropriate integration methods.",
        icon: Plug,
      },
      {
        title: "WordPress Migration & Modernization",
        text: "Move or modernize websites while carefully handling content, URLs, media, functionality, integrations, and other elements that need to remain usable after the transition.",
        icon: RefreshCw,
      },
      {
        title: "WordPress Performance & Security Optimization",
        text: "Improve page delivery, code and asset efficiency, plugin configuration, access controls, updates, and other technical areas that influence WordPress performance and security.",
        icon: Gauge,
      },
      {
        title: "WordPress Maintenance & Support",
        text: "Keep your WordPress website functional after launch with updates, backups, troubleshooting, monitoring, compatibility checks, and ongoing technical improvements.",
        icon: Wrench,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our WordPress Development Process",
    text: "Our WordPress development process connects business requirements, content structure, UX, development, integrations, testing, and post-launch support from the beginning.",
    center: {
      title: "Our [WordPress Development] Process",
      text: "Connecting business requirements, content structure, UX, development, integrations, testing, and post-launch support.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery & Requirements Analysis",
        text: "We identify your business goals, audiences, website requirements, content needs, integrations, existing technology, and technical constraints before defining the WordPress solution.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Content Architecture & UX Planning",
        text: "We organize page types, content relationships, user journeys, navigation, and editor requirements so both visitors and internal teams can use the website efficiently.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Design & WordPress Architecture",
        text: "We define responsive layouts, reusable components, theme structure, plugins, custom functionality, and integrations according to the approved requirements.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Theme, Block & Functionality Development",
        text: "Our developers build WordPress templates, blocks, functionality, and required customizations while keeping usability, maintainability, and responsive behavior in focus.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Integrations & Content Implementation",
        text: "We connect required APIs and third-party platforms, configure website functionality, and implement or migrate content into the planned WordPress structure.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Quality, Performance & Security Testing",
        text: "We test important pages, forms, functionality, responsiveness, integrations, editing workflows, performance, and security-related configurations before launch.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Deployment, Support & Improvement",
        text: "After launch, we can support updates, backups, troubleshooting, performance improvements, compatibility checks, and new functionality as your website evolves.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [WordPress Development]",
    text: "Modern WordPress development combines proven web technologies with WordPress-specific functionality to build websites that are responsive, maintainable, and flexible enough to support future improvements.",
    // One full-width card, items in two rows of three.
    groups: [
      {
        title: "Technologies",
        cols: 3,
        items: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL / MariaDB", "WordPress REST API"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Flexible content management and customizable functionality make WordPress suitable for businesses across industries with different publishing, user experience, integration, and website management requirements.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    // The live Media & Publishing card shows a retail image and Nonprofits shows a logistics image;
    // the closest existing images are used here until dedicated ones are available.
    items: [
      {
        title: "Healthcare",
        text: "Build structured healthcare websites for services, locations, resources, professional profiles, patient information, and other content that needs to remain organized and accessible.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Media & Publishing",
        text: "Structure content-heavy WordPress websites around categories, authors, custom content types, editorial workflows, and reusable publishing components.",
        image: industry("ml-marketing.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Build scalable marketing and corporate websites for technology businesses that need product content, integrations, resources, documentation, and evolving conversion journeys.",
        image: industry("ml-saas.png"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Create property and real estate websites with structured service, location, agent, resource, and lead-generation content supported by required integrations.",
        image: industry("lam-real-estate.png"),
        href: "#",
      },
      {
        title: "Nonprofits & Organizations",
        text: "Develop manageable websites for organizations publishing campaigns, resources, events, impact information, news, and frequently changing stakeholder content.",
        image: industry("consulting-professional.webp"),
        href: "#",
      },
      {
        title: "Education & eLearning",
        text: "Develop websites for educational organizations that need structured programs, resources, faculty information, events, publications, and frequently updated content.",
        image: industry("wa-education.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    // The live heading repeats "Your" ("…as Your Your WordPress Development Company?").
    title: "Why Choose SSA Soft as [Your WordPress Development Company?]",
    text: "Choosing a WordPress development company should involve more than comparing themes and plugins. The right technology partner should understand how your website needs to work for visitors, editors, marketing teams, and the systems connected to it.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Support Beyond Website Launch",
        text: "Our team can continue supporting updates, compatibility, troubleshooting, optimization, integrations, and functionality as your WordPress website and business requirements evolve.",
      },
      {
        title: "Performance, Security & SEO Foundations",
        text: "Responsive development, technical structure, performance considerations, access controls, and search-friendly implementation are considered during development instead of only after launch.",
      },
      {
        title: "Editor-Friendly Content Management",
        text: "We structure reusable templates, content types, and editing controls so your team can manage routine website content without navigating unnecessary options or developer dependencies.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered technology company with capabilities across web development, custom software, UX/UI, cloud, integrations, QA, AI, and digital solutions.",
      },
      {
        title: "Business-First WordPress Architecture",
        text: "We plan WordPress around your users, content, workflows, integrations, and future requirements instead of allowing a theme or plugin stack to dictate how your website works.",
      },
      {
        title: "Customization Without Unnecessary Complexity",
        text: "We use native functionality and proven solutions where they fit, while developing custom themes, blocks, plugins, or integrations when your requirements genuinely need them.",
      },
    ],
  },
  cta: {
    title: "Ready to Build a WordPress Website That Works Beyond Launch?",
    text: "Your WordPress website should be easy for customers to use, practical for your team to manage, and flexible enough to support what comes next.\n\nWhether you need a new custom website, an existing WordPress platform improved, or specific functionality integrated, SSA Soft can help you choose and build the right level of WordPress development for your requirements.",
    button: { label: "Discuss Your WordPress Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How much does custom WordPress development cost?",
        a: "The cost depends on design requirements, page and content structure, custom functionality, integrations, migration needs, and project complexity. A useful estimate requires defining the actual scope rather than pricing WordPress development by page count alone.",
      },
      {
        q: "How long does a custom WordPress website take to develop?",
        a: "Development time varies with website size, design readiness, custom features, integrations, content migration, and approval cycles. A focused business website can be completed considerably faster than a complex content or enterprise platform.",
      },
      {
        q: "Is WordPress still a good choice for business websites?",
        a: "WordPress can be a strong choice when a business needs flexible content management, custom functionality, integrations, and control over its website. The decision should depend on project requirements rather than choosing WordPress simply because it is popular.",
      },
      {
        q: "When should you build a custom WordPress plugin instead of using an existing one?",
        a: "Custom development makes sense when existing plugins cannot meet a specific requirement reliably or would require unnecessary workarounds and dependencies. Proven plugins are often more practical when they already solve the requirement well.",
      },
      {
        q: "Can a WordPress website be built without relying on too many plugins?",
        a: "Yes. Native WordPress features, custom blocks, appropriate theme architecture, and selective custom development can reduce unnecessary plugin dependency. The objective should be to use each plugin for a clear purpose rather than installing multiple tools that solve overlapping problems.",
      },
    ],
  },
};

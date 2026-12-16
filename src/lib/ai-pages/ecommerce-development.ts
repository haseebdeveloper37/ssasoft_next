import {
  CreditCard,
  Plug,
  RefreshCw,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
  TrendingUp,
  Code2,
  Wrench,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const ecommerceDevelopment: AiPageContent = {
  path: "/services/ecommerce-development/",
  meta: {
    title: "eCommerce Development Services | Ready to Sell | SSA Soft",
    description:
      "Launch or upgrade your store with SSA Soft's eCommerce development services. Build custom storefronts with secure payments and smooth checkout. Get a quote.",
  },
  hero: {
    title: "Ecommerce Development [Services]",
    text: "Build an ecommerce experience that connects more than products and checkout. SSA Soft provides ecommerce development services for businesses that need reliable storefronts, custom functionality, mobile commerce, integrations, and scalable operations. We connect customer-facing experiences with payments, inventory, orders, and business systems to create commerce solutions that remain manageable as products, customers, channels, and transaction volumes grow.",
    cta: { label: "Discuss Your Ecommerce Project", href: "/contact-us/" },
    cards: [
      { label: "Custom Online Stores", icon: Store },
      { label: "Shopping Experience", icon: ShoppingBag },
      { label: "Secure Payments", icon: CreditCard },
      { label: "Sales Growth", icon: TrendingUp },
    ],
  },
  why: {
    kicker: "- Why Ecommerce Development?",
    title: "When [Selling Online Requires More Than] a Storefront",
    paragraphs: [
      "An ecommerce platform has to support the entire buying journey—from product discovery and account creation to payment, checkout, and order completion. Custom ecommerce development services help businesses shape these experiences around their products, customers, workflows, and growth requirements instead of forcing operations into a rigid system.",
      "Behind the storefront, inventory, orders, payments, shipping, customer data, and business systems also need to work together reliably. A well-planned ecommerce solution reduces disconnected workflows and gives businesses a stronger foundation for adding products, integrations, sales channels, and functionality without repeatedly rebuilding the commerce experience.",
    ],
    card: {
      title: "Build Powerful E-Commerce Experiences That Convert",
      image: "/images/ec-why-card.webp",
      items: [
        "Custom E-Commerce Development",
        "E-Commerce UI/UX Design",
        "Payment & Shipping Integration",
        "Store Optimization & Scalability",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Ecommerce Development Services] We Provide",
    text: "SSA Soft delivers professional ecommerce development services for businesses launching new commerce experiences, extending existing platforms, connecting operational systems, or preparing ecommerce infrastructure for future growth.",
    items: [
      {
        title: "Ecommerce Website Development",
        text: "Build responsive ecommerce storefronts with structured product experiences, customer accounts, cart and checkout functionality, and an interface designed around how customers browse and buy.",
        icon: Store,
      },
      {
        title: "Custom Ecommerce Development",
        text: "Develop tailored ecommerce functionality around unique pricing, catalogs, customer journeys, workflows, and business rules when standard platform features cannot support the requirement efficiently.",
        icon: Code2,
      },
      {
        title: "Shopify Development",
        text: "Create, customize, and extend Shopify stores with storefront functionality, theme development, integrations, and commerce features aligned with your business and customer experience requirements.",
        icon: ShoppingCart,
      },
      {
        title: "Ecommerce App Development",
        text: "Develop mobile ecommerce experiences that help customers discover products, manage accounts, complete purchases, and interact with your brand through convenient app-based shopping journeys.",
        icon: Smartphone,
      },
      {
        title: "Ecommerce API & System Integration",
        text: "Connect ecommerce platforms with payment gateways, CRMs, ERPs, inventory systems, shipping providers, analytics tools, and other services to keep business data moving reliably.",
        icon: Plug,
      },
      {
        title: "Ecommerce Migration & Replatforming",
        text: "Move ecommerce stores, products, customer data, functionality, and integrations to a more suitable platform while planning carefully for URLs, business continuity, and existing digital assets.",
        icon: RefreshCw,
      },
      {
        title: "Ecommerce Maintenance & Support",
        text: "Keep ecommerce systems reliable with updates, issue resolution, compatibility checks, performance improvements, security maintenance, and functionality enhancements after launch.",
        icon: Wrench,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our Ecommerce Development Process",
    text: "The ecommerce development process connects customer experience, commerce functionality, integrations, data, testing, and operational requirements from initial planning through launch and ongoing improvement.",
    center: {
      title: "Our [Ecommerce Development] Process",
      text: "Connecting customer experience, commerce functionality, integrations, data, testing, and operational requirements through launch and beyond.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery & Commerce Requirements",
        text: "We identify your business model, products, customers, sales channels, workflows, integrations, platform requirements, and growth plans before defining the solution.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Platform & Architecture Planning",
        text: "We determine the appropriate platform, application structure, data flows, integrations, and technical approach based on business requirements rather than platform popularity alone.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "UX/UI & Shopping Journey Design",
        text: "We structure product discovery, navigation, product pages, cart, checkout, accounts, and other key journeys around usability and conversion requirements.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Ecommerce Development",
        text: "Our developers build storefront functionality, custom features, commerce logic, customer experiences, and required backend components according to the approved architecture.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Payments, APIs & System Integration",
        text: "We connect payment gateways and required business systems, including inventory, CRM, ERP, shipping, analytics, and third-party ecommerce services.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Quality, Security & Performance Testing",
        text: "We test critical shopping journeys, payments, integrations, responsiveness, data handling, security, and performance before the ecommerce solution moves into production.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Launch, Support & Optimization",
        text: "After deployment, we can support monitoring, updates, issue resolution, performance improvements, integrations, and new functionality as commerce requirements evolve.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [Ecommerce Development]",
    text: "Technology choices should support the way your business sells, operates, and plans to grow—not force your ecommerce strategy around a particular platform.",
    // Two half cards, then the integrations as a full-width card.
    groups: [
      { title: "Commerce Platforms", cols: 2, items: ["Shopify", "WooCommerce", "Custom Ecommerce Solutions"] },
      {
        title: "Web & Application Technologies",
        cols: 2,
        items: ["JavaScript", "PHP", "HTML5", "CSS3", "REST APIs"],
      },
      {
        title: "Commerce Integrations",
        cols: 3,
        items: [
          "Payment Gateways",
          "CRM & ERP Systems",
          "Inventory Management",
          "Shipping & Fulfillment Services",
          "Analytics Platforms",
          "Third-Party APIs",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Different industries require different ecommerce workflows. SSA Soft develops commerce experiences around the products, customers, transactions, and operational requirements that shape each business model.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare & Wellness",
        text: "Develop ecommerce experiences for eligible healthcare, wellness, and consumer health products with structured catalogs, secure transactions, and appropriate customer workflows.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Fashion & Apparel",
        text: "Create product-rich shopping experiences with collections, variants, sizing, promotions, customer accounts, and responsive journeys designed for frequent browsing and purchasing.",
        image: industry("ec-fashion.webp"),
        href: "#",
      },
      {
        title: "Retail & Consumer Goods",
        text: "Support growing product catalogs, promotions, inventory workflows, online ordering, customer accounts, and connected retail operations across digital channels.",
        image: industry("ec-retail.webp"),
        href: "#",
      },
      {
        title: "B2B & Wholesale",
        text: "Support business purchasing with account-based experiences, bulk ordering, custom pricing, quote workflows, catalogs, and integrations with operational systems.",
        image: industry("ec-b2b.webp"),
        href: "#",
      },
      {
        title: "Food & Consumer Products",
        text: "Build ecommerce journeys around product discovery, repeat purchasing, promotions, order management, delivery requirements, and customer retention.",
        image: industry("ec-food.webp"),
        href: "#",
      },
      {
        title: "Electronics & Technology",
        text: "Manage detailed product information, categories, specifications, inventory, customer accounts, and purchasing journeys across complex product catalogs.",
        image: industry("ec-electronics.webp"),
        href: "#",
      },
      {
        title: "Marketplace & Multi-Vendor Businesses",
        text: "Develop commerce environments that connect customers with multiple sellers, products, transactions, and administrative workflows through a unified platform experience.",
        image: industry("ec-marketplace.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft for [Ecommerce Development?]",
    text: "Choosing an ecommerce development company means finding a technology partner that understands both the customer-facing store and the systems required to operate commerce behind it.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Long-Term Commerce Support",
        text: "SSA Soft can continue supporting integrations, platform improvements, performance optimization, maintenance, and new commerce functionality as your business grows.",
      },
      {
        title: "Performance & Customer Experience Focus",
        text: "We consider responsive shopping journeys, product discovery, checkout usability, application performance, and scalability throughout development rather than treating them as post-launch fixes.",
      },
      {
        title: "Connected Ecommerce Ecosystem",
        text: "Storefronts, payments, inventory, orders, CRM, ERP, shipping, and other systems are considered together to reduce disconnected workflows and manual data handling.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered technology company with capabilities across ecommerce, web and mobile development, custom software, integrations, cloud infrastructure, UX/UI, and QA.",
      },
      {
        title: "Business-First Commerce Strategy",
        text: "We begin with products, customers, workflows, sales channels, integrations, and operational requirements before recommending platforms or development approaches.",
      },
      {
        title: "Customization Without Unnecessary Complexity",
        text: "Our customized ecommerce development services use existing platform capabilities where they work well and introduce custom functionality where business requirements genuinely justify it.",
      },
    ],
  },
  cta: {
    title: "Ready to Build an Ecommerce Experience That Can Grow With Your Business?",
    text: "A successful ecommerce solution should make purchasing easier for customers while making commerce operations easier to manage behind the scenes.\n\nWhether you are launching a new store, extending an existing platform, connecting business systems, or preparing for greater scale, SSA Soft can help you build around the requirements that matter to your customers and operations.",
    button: { label: "Discuss Your Ecommerce Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How much do ecommerce development services cost?",
        a: "The cost depends on platform choice, storefront complexity, custom functionality, integrations, data migration, UX/UI requirements, and project scope. A useful estimate requires reviewing the actual commerce and technical requirements first.",
      },
      {
        q: "How long does it take to develop an ecommerce solution?",
        a: "A straightforward platform-based store may take considerably less time than a custom marketplace or integrated ecommerce system. Timelines depend on design, functionality, catalog complexity, integrations, migration, and testing requirements.",
      },
      {
        q: "Should I choose a platform or custom ecommerce development?",
        a: "Platform-based development is often practical when established functionality meets your requirements. Custom development becomes more valuable when unique workflows, integrations, business rules, or customer experiences cannot be supported efficiently by standard platform capabilities.",
      },
      {
        q: "Which ecommerce platform is best for my business?",
        a: "There is no single best platform for every business. The right choice depends on catalog size, B2B or B2C requirements, customization, integrations, internal resources, budget, expected growth, and how much control the business needs over the commerce experience.",
      },
      {
        q: "Can an existing ecommerce store be migrated without losing SEO or business data?",
        a: "A carefully planned migration can preserve important products, customer and order data, URLs, redirects, integrations, and search signals. The exact migration strategy depends on the existing platform, destination platform, data structure, and technical setup.",
      },
    ],
  },
};

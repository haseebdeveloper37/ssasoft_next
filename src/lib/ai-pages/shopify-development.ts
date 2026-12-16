import {
  Gauge,
  LayoutTemplate,
  Palette,
  Plug,
  RefreshCw,
  Rocket,
  Store,
  TrendingUp,
  Wrench,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const shopifyDevelopment: AiPageContent = {
  path: "/services/ecommerce-development/shopify-development/",
  meta: {
    title: "Shopify Development Services | Tailored Stores | SSA Soft",
    description:
      "Make Shopify work for your brand. SSA Soft's Shopify development services cover custom themes, app integrations and store setup. Request a quote.",
  },
  hero: {
    title: "Shopify Development [Services]",
    text: "Your Shopify store should do more than look good—it should make buying easier, operations smoother, and growth easier to manage. SSA Soft provides Shopify development services for brands that need custom storefronts, faster performance, seamless integrations, and scalable functionality built around real customer journeys, day-to-day ecommerce operations, and business growth.",
    cta: { label: "Talk to a Shopify Expert", href: "/contact-us/" },
    cards: [
      { label: "Custom Storefronts", icon: Store },
      { label: "Theme Customization", icon: Palette },
      { label: "App Integrations", icon: Plug },
      { label: "Sales Optimization", icon: TrendingUp },
    ],
  },
  why: {
    kicker: "- Why Shopify Development?",
    title: "When [Your Store Needs More Than a] Standard Theme Setup",
    paragraphs: [
      "Shopify provides a strong commerce foundation, but every business has different products, customer journeys, integrations, and operational requirements. Professional Shopify web development services help shape the platform around those needs instead of forcing the business to work within unnecessary theme, app, or workflow limitations.",
      "The right Shopify solution should also remain manageable after launch. Thoughtful theme architecture, selective app usage, reliable integrations, and performance-focused development can help customers shop more easily while giving internal teams greater control over products, content, merchandising, campaigns, and future improvements.",
    ],
    card: {
      title: "Build Powerful Shopify Stores That Drive Sales",
      image: "/images/shopify-why-card.webp",
      items: [
        "Custom Shopify Store Development",
        "Shopify Theme Customization",
        "Shopify App Integration",
        "Shopify Store Optimization",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Shopify Development Services] We Provide",
    text: "SSA Soft provides custom Shopify development services for businesses launching new stores, improving existing storefronts, migrating from other platforms, or extending Shopify around more complex ecommerce requirements.",
    items: [
      {
        title: "Shopify Store Development & Redesign",
        text: "Build or redesign responsive Shopify stores around your brand, products, customer journeys, and conversion requirements while keeping everyday store management practical.",
        icon: Store,
      },
      {
        title: "Custom Shopify Theme Development",
        text: "Create tailored Shopify themes, sections, templates, and storefront experiences when standard themes cannot provide the design flexibility or functionality your business requires.",
        icon: LayoutTemplate,
      },
      {
        title: "Shopify Migration & Replatforming",
        text: "Move products, customers, content, URLs, and important store functionality to Shopify while planning for integrations, redirects, operational continuity, and existing search visibility.",
        icon: RefreshCw,
      },
      {
        title: "Shopify App & Third-Party Integration",
        text: "Extend Shopify with appropriate apps and integrations for payments, CRM, ERP, inventory, shipping, analytics, marketing, and other business systems.",
        icon: Plug,
      },
      {
        title: "Shopify Plus Development",
        text: "Support larger or more complex ecommerce businesses with Shopify Plus development for advanced commerce requirements, integrations, B2B workflows, and scalable storefront experiences.",
        icon: Rocket,
      },
      {
        title: "Shopify Performance Optimization",
        text: "Improve storefront performance by reviewing theme code, scripts, apps, assets, and user journeys that may be affecting page speed, responsiveness, and shopping experience.",
        icon: Gauge,
      },
      {
        title: "Shopify Maintenance & Support",
        text: "Keep Shopify stores reliable with troubleshooting, theme updates, app compatibility checks, performance improvements, integrations, and ongoing technical support as requirements evolve.",
        icon: Wrench,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our Shopify Development Process",
    text: "A structured Shopify development process keeps business requirements, storefront experience, integrations, testing, and merchant usability aligned from initial planning through launch and ongoing improvement.",
    center: {
      title: "Our [Shopify Development] Process",
      text: "Aligning business requirements, storefront experience, integrations, testing, and merchant usability.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery & Store Requirements",
        text: "Business goals, products, customers, sales channels, current systems, integrations, and growth plans are reviewed to define the right Shopify project scope.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Shopify Plan & Architecture Planning",
        text: "The appropriate Shopify setup, theme approach, apps, integrations, data flows, and customization requirements are selected according to actual business needs rather than platform popularity alone.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "UX/UI & Storefront Planning",
        text: "Navigation, collections, product pages, cart, checkout, account experiences, and key shopping journeys are structured around usability, merchandising, and conversion requirements.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Shopify Theme & Functionality Development",
        text: "Storefront components, theme sections, templates, custom functionality, and required ecommerce features are developed according to the approved design and technical approach.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Apps, APIs & System Integration",
        text: "Required apps and business systems are connected with Shopify to support payments, inventory, CRM, ERP, shipping, analytics, marketing, and other operational workflows.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Quality, Performance & Store Testing",
        text: "Critical shopping journeys, responsive layouts, apps, integrations, product functionality, performance, and store configurations are tested before launch.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Launch, Support & Optimization",
        text: "Following deployment, the store can be monitored, maintained, and improved as products, campaigns, integrations, customer behavior, and business requirements change.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Technologies Behind] Our [Shopify Development]",
    text: "Modern Shopify development combines native platform capabilities with established web technologies and APIs to create storefronts that remain flexible for merchants and maintainable for development teams.",
    // Two half cards, then the capabilities as a full-width card.
    groups: [
      {
        title: "Shopify Technologies",
        cols: 2,
        items: [
          "Liquid",
          "Shopify Theme Architecture",
          "Online Store 2.0",
          "JSON Templates",
          "Sections & Blocks",
          "Shopify GraphQL APIs",
        ],
      },
      { title: "Development Technologies", cols: 2, items: ["HTML5", "CSS3", "JavaScript", "JSON"] },
      {
        title: "Shopify Development Capabilities",
        cols: 3,
        items: [
          "Custom Theme Development",
          "Shopify Functions",
          "Checkout UI Extensions",
          "Third-Party Integrations",
          "Custom Storefront Functionality",
          "Performance Optimization",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Different ecommerce businesses require different product structures, buying journeys, integrations, and merchandising workflows. Our Shopify ecommerce development services can be adapted around the way each business sells and operates.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Fashion & Apparel",
        text: "Build Shopify stores around collections, product variants, sizing, promotions, visual merchandising, customer accounts, and mobile-first shopping journeys.",
        image: industry("shopify-fashion.webp"),
        href: "#",
      },
      {
        title: "Beauty & Personal Care",
        text: "Create product-focused storefronts with strong visual presentation, product education, bundles, promotions, repeat-purchase journeys, and flexible merchandising.",
        image: industry("shopify-beauty.webp"),
        href: "#",
      },
      {
        title: "Retail & Consumer Goods",
        text: "Support growing catalogs, promotions, inventory workflows, customer accounts, online ordering, and integrations across modern retail operations.",
        image: industry("shopify-retail.webp"),
        href: "#",
      },
      {
        title: "Food & Beverage",
        text: "Develop Shopify stores around product discovery, bundles, repeat orders, promotions, delivery requirements, and customer retention journeys.",
        image: industry("shopify-food.webp"),
        href: "#",
      },
      {
        title: "Electronics & Technology",
        text: "Organize detailed catalogs, specifications, variants, accessories, inventory, and customer journeys across more complex product ranges.",
        image: industry("shopify-electronics.webp"),
        href: "#",
      },
      {
        title: "B2B & Wholesale",
        text: "Support business purchasing with company accounts, catalogs, pricing requirements, bulk orders, integrations, and other B2B commerce workflows where Shopify capabilities fit.",
        image: industry("shopify-b2b.webp"),
        href: "#",
      },
      {
        title: "Lifestyle & Home Products",
        text: "Create visually engaging Shopify experiences for businesses selling furniture, décor, accessories, and lifestyle products with structured collections and merchandising.",
        image: industry("shopify-lifestyle.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft as Your [Shopify Development Company?]",
    text: "Choosing a Shopify development company should involve more than finding a team that can install themes and apps. The right partner should understand how storefront experience, integrations, merchant workflows, performance, and future growth work together.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Performance & Long-Term Maintainability",
        text: "Theme architecture, scripts, apps, integrations, and storefront functionality are developed with performance and future updates in mind rather than focusing only on launch-day appearance.",
      },
      {
        title: "Connected Ecommerce Operations",
        text: "Shopify can be integrated with payments, inventory, CRM, ERP, shipping, analytics, and other systems to support more reliable data flows across ecommerce operations.",
      },
      {
        title: "Customer & Merchant Experience",
        text: "Development considers both sides of the platform: how easily customers can shop and how efficiently your internal team can manage products, content, merchandising, and campaigns.",
      },
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered technology company with capabilities across ecommerce, web development, custom software, mobile applications, integrations, cloud infrastructure, UX/UI, and QA.",
      },
      {
        title: "Business Requirements Before Apps",
        text: "Shopify features, apps, and custom functionality are selected around your workflows and goals instead of adding tools simply because they are available in the ecosystem.",
      },
      {
        title: "Customization Without App Bloat",
        text: "Native Shopify capabilities and proven apps are used where they solve requirements well, while custom development is introduced when it provides a clear advantage.",
      },
    ],
  },
  cta: {
    title: "Ready to Build a Shopify Store Around Your Business?",
    text: "Your Shopify store should make purchasing easier for customers without making everyday ecommerce management harder for your team.\n\nWhether you are launching a new store, redesigning an existing Shopify experience, migrating from another platform, or connecting more complex business systems, SSA Soft can help you build the right level of Shopify functionality for your requirements.",
    button: { label: "Discuss Your Shopify Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How much do Shopify development services cost?",
        a: "The cost depends on theme requirements, custom functionality, integrations, migration, store complexity, and whether existing Shopify features or apps can meet the requirements. A reliable estimate starts with defining the actual project scope.",
      },
      {
        q: "How long does it take to develop a Shopify store?",
        a: "A straightforward Shopify build can take significantly less time than a highly customized store with migrations and complex integrations. The timeline depends on design readiness, catalog size, functionality, apps, integrations, and testing requirements.",
      },
      {
        q: "Should I use an existing Shopify theme or build a custom theme?",
        a: "An existing theme can work well when its structure fits your brand and functionality requirements. Custom theme development makes more sense when the store requires greater control over design, merchandising, user experience, or functionality.",
      },
      {
        q: "When does a business need Shopify Plus?",
        a: "Shopify Plus is generally more relevant when a business has advanced commerce requirements such as larger-scale operations, B2B workflows, greater customization needs, or more complex integrations. The decision should be based on requirements rather than store size alone.",
      },
      {
        q: "Can an existing ecommerce store be migrated to Shopify without losing data or SEO?",
        a: "A carefully planned migration can preserve important products, customers, content, URLs, redirects, integrations, and search signals. The migration strategy should account for both ecommerce operations and technical SEO before the platform switch.",
      },
    ],
  },
};

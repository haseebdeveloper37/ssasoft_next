import {
  BarChart3,
  ClipboardCheck,
  FileSearch,
  KeyRound,
  Link2,
  MapPin,
  Search,
  Settings2,
  ShoppingCart,
  TrendingUp,
  Wrench,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const seoServices: AiPageContent = {
  path: "/services/digital-marketing/seo-services/",
  meta: {
    title: "SEO Services | Be Found for the Right Searches | SSA Soft",
    description:
      "Not showing up for searches your buyers make? SSA Soft's SEO services combine keyword strategy, technical improvements and content. Discuss your SEO goals.",
  },
  hero: {
    title: "SEO Services Built [Around Search Intent]",
    text: "Getting more search visibility only matters when it brings the right people to your business. SSA Soft provides SEO services that connect search intent, technical performance, content, and website authority to improve qualified organic visibility. Our search engine optimization services prioritize what is limiting growth, implement the right improvements, and measure their impact beyond rankings alone.",
    // The live button reads "Talk to SEO Expert".
    cta: { label: "Talk to an SEO Expert", href: "/contact-us/" },
    cards: [
      { label: "Search Intent", icon: Search },
      { label: "Keyword Strategy", icon: KeyRound },
      { label: "Technical SEO", icon: Settings2 },
      { label: "Organic Rankings", icon: TrendingUp },
    ],
  },
  why: {
    kicker: "- Why SEO?",
    title: "When [Better Rankings Alone Are] Not the Goal",
    paragraphs: [
      "A website can rank for hundreds of keywords and still generate little business if those searches do not match what its customers actually need. Effective SEO marketing services connect relevant search demand with the right service, product, location, and informational pages so visibility has a clear business purpose.",
      "SEO also depends on more than content. Crawlability, site architecture, internal links, page experience, authority, and technical implementation can all limit performance. The right strategy identifies the strongest constraints first instead of applying the same monthly checklist to every website.",
    ],
    card: {
      title: "Get Found Where Your Audience Is Searching",
      image: "/images/seo-why-card.webp",
      items: [
        "Search Intent Analysis",
        "Keyword Research & Strategy",
        "Technical & On-Page SEO",
        "Organic Growth & Performance",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[What SEO Services Does Your Website] Actually Need?",
    text: "SSA Soft delivers professional SEO services around the technical, content, relevance, and authority factors that influence how businesses are discovered across organic search.",
    items: [
      {
        title: "SEO Audit & Strategy",
        text: "Identify technical issues, search gaps, competing pages, content opportunities, and priority actions before investing time in work that may have limited impact.",
        icon: ClipboardCheck,
      },
      {
        title: "Technical SEO Services",
        text: "Improve crawlability, indexation, website architecture, redirects, canonicals, structured data, page performance, and other technical factors that can limit organic visibility.",
        icon: Wrench,
      },
      {
        title: "On-Page SEO",
        text: "Align page topics, search intent, headings, metadata, content, internal links, and supporting elements so users and search engines can clearly understand each page's purpose.",
        icon: FileSearch,
      },
      {
        title: "Local SEO Services",
        text: "Strengthen visibility for location-based searches through Google Business Profile optimization, local landing pages, citations, reputation signals, and geographically relevant search strategies.",
        icon: MapPin,
      },
      {
        title: "Ecommerce SEO Services",
        text: "Improve organic discovery across categories, products, collections, faceted navigation, internal linking, technical architecture, and commercial search journeys for ecommerce websites.",
        icon: ShoppingCart,
      },
      {
        title: "Off-Page SEO & Authority Building",
        text: "Build stronger external authority through relevant links, brand mentions, competitor backlink analysis, digital outreach, and opportunities that increase trust around important topics.",
        icon: Link2,
      },
      {
        title: "SEO Measurement & Continuous Optimization",
        text: "Track query visibility, organic landing pages, conversions, competitors, technical health, and changing search behavior to identify what should be improved next.",
        icon: BarChart3,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "How SSA Soft Builds Your SEO Strategy",
    text: "A structured SEO management process connects business goals with search demand, technical implementation, content priorities, authority building, and measurable performance.",
    center: {
      title: "Our [SEO Strategy] Process",
      text: "Connecting business goals with search demand, technical work, content, authority, and measurable performance.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Business & Search Discovery",
        text: "Business goals, target audiences, priority services or products, competitors, existing performance, and conversion paths are reviewed before defining SEO priorities.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "SEO Audit & Competitive Analysis",
        text: "Technical health, organic visibility, content, internal linking, backlinks, competitors, and existing search performance are analyzed to identify meaningful gaps and constraints.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Keyword Research & Intent Mapping",
        text: "Search terms are grouped by intent and mapped to appropriate pages so one URL targets a clear purpose while unnecessary duplication and keyword cannibalization are reduced.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Technical & On-Page Prioritization",
        text: "High-impact technical issues and page-level improvements are prioritized according to their potential effect on accessibility, relevance, user experience, and organic performance.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Content & Authority Development",
        text: "Existing pages are improved and new content opportunities are developed where genuine search demand, content gaps, expertise, or authority requirements justify the work.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Measurement & Reporting",
        text: "Rankings are reviewed alongside organic traffic, landing-page performance, leads, conversions, and other relevant KPIs to understand whether visibility is producing business value.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Continuous Optimization",
        text: "Search behavior, competitors, website changes, algorithms, and performance data are reviewed over time so the strategy can evolve rather than remain tied to a fixed checklist.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[SEO Tools We Use] to Make Better Decisions",
    text: "No single SEO tool shows the complete picture. We use search, analytics, crawling, and competitive research platforms to understand how your website performs, identify technical and content gaps, uncover search opportunities, and make SEO decisions based on data rather than assumptions.",
    // Two half cards side by side.
    groups: [
      {
        title: "Search & Analytics",
        cols: 2,
        // The live list shows "HTML5aGoogle Tag Manager".
        items: ["Google Search Console", "Google Analytics 4", "Google Tag Manager"],
      },
      {
        title: "SEO Research & Competitive Analysis",
        cols: 2,
        items: [
          "Semrush",
          "Ahrefs",
          "Google Trends",
          "Screaming Frog SEO Spider",
          "PageSpeed Insights",
          "Google Rich Results Test",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Search behavior differs by industry, buying cycle, location, competition, and the type of decision a customer is making. SEO strategies should reflect those differences rather than applying identical keyword and content plans to every business.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Improve discovery for services, locations, educational topics, and high-intent searches while keeping content quality and trust requirements in focus.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Ecommerce & Retail",
        text: "Connect category, product, commercial, and informational search demand with scalable ecommerce architecture and stronger organic shopping journeys.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Build visibility around product categories, solutions, integrations, use cases, comparisons, and educational searches throughout longer B2B buying journeys.",
        image: industry("ml-saas.png"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Support local, property, neighborhood, market, and agent-related search journeys across organic results and location-based discovery.",
        image: industry("lam-real-estate.png"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Target service and problem-aware searches that help prospective clients understand expertise, evaluate options, and move toward consultation.",
        image: industry("mvp-professional.webp"),
        href: "#",
      },
      {
        title: "B2B & Manufacturing",
        text: "Reach specialized buyers through product, capability, industry, application, and technical search terms often associated with longer sales cycles.",
        image: industry("seo-b2b.webp"),
        href: "#",
      },
      {
        title: "Local & Multi-Location Businesses",
        text: "Build visibility across Google Search, Maps, location pages, service areas, reviews, and locally relevant search demand.",
        image: industry("seo-local.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft [for SEO Services?]",
    text: "Choosing an SEO partner is not only about finding someone who can research keywords or produce reports. You need a team that can identify what is holding your website back, explain the priorities clearly, implement the required changes, and show how organic performance is progressing over time.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Transparent Prioritization & Reporting",
        text: "Recommendations are tied to identified problems, opportunities, and measurable data so clients can understand what is being worked on, why it matters, and what changes over time.",
      },
      {
        title: "Business-Focused Measurement",
        text: "Organic visibility is evaluated alongside qualified traffic, leads, conversions, and relevant business KPIs instead of treating ranking improvements as the final outcome.",
      },
      {
        title: "Search Visibility Beyond Traditional Rankings",
        text: "Core SEO foundations are developed with modern discovery in mind, including Google Search, AI-assisted search experiences, and clearer brand and content signals.",
      },
      {
        title: "SEO Strategy Before Activity",
        text: "Work begins with search demand, business priorities, website condition, and competitive gaps rather than a predetermined monthly list of tasks.",
      },
      {
        title: "Technical Expertise Beyond Recommendations",
        text: "SEO findings can involve development, CMS, performance, structured data, architecture, or implementation issues. SSA Soft's broader web-development capabilities help connect recommendations with technical execution.",
      },
      {
        title: "Intent-Driven Keyword Mapping",
        text: "Keywords are grouped according to what users actually want and mapped to the most appropriate pages rather than creating unnecessary URLs for every keyword variation.",
      },
    ],
  },
  cta: {
    title: "Find What Is Limiting Your Organic Growth",
    text: "More SEO activity does not automatically mean better results. The right starting point is understanding where your strongest search opportunities are and what is currently preventing your website from capturing them.\n\nSSA Soft can review your search visibility, technical foundation, content structure, competitors, and current performance to identify where focused SEO work can create the most value.",
    button: { label: "Review My SEO Opportunities", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What should professional SEO services include?",
        a: "A complete SEO engagement can include technical analysis, keyword and intent research, on-page optimization, content strategy, internal linking, authority building, competitor analysis, and performance measurement. The actual priorities should depend on the website rather than a fixed checklist.",
      },
      {
        q: "How long does SEO take to produce measurable results?",
        a: "SEO usually develops progressively rather than immediately. Timing depends on competition, website condition, existing authority, technical issues, content quality, and how quickly recommended improvements can be implemented.",
      },
      {
        q: "How much do SEO services cost?",
        a: "Pricing depends on website size, competition, market scope, technical complexity, content needs, and the amount of ongoing work required. A useful quote should follow an assessment of the actual SEO requirements rather than a generic package alone.",
      },
      {
        q: "Can SEO help a business appear in AI Overviews and LLMs?",
        a: "Strong technical accessibility, useful content, clear entities, authority, and credible information can support visibility across traditional and AI-assisted search. Google states that its established SEO best practices continue to apply to its generative search experiences.",
      },
      {
        q: "Do I need ongoing SEO services or only an SEO audit?",
        a: "An audit is useful for identifying problems and opportunities, while ongoing SEO is more appropriate when implementation, content development, authority building, competitor monitoring, and continuous optimization are required.",
      },
    ],
  },
};

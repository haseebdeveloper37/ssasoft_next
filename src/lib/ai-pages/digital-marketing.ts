// DRAFT: the "SaaS and Technology" industry text is our own; the live card repeats the WordPress
// page's copy about building corporate websites.
import { BarChart3, FileText, Magnet, MousePointerClick, Network, Search, Share2, Target } from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const digitalMarketing: AiPageContent = {
  path: "/services/digital-marketing/",
  meta: {
    title: "Digital Marketing Services | More Than Visibility | SSA Soft",
    description:
      "Build a clearer path from discovery to inquiry. SSA Soft's digital marketing services connect SEO, paid ads and social media. Tell us who you want to reach.",
  },
  hero: {
    title: "Digital Marketing [Services]",
    text: "Reach the right audience with digital marketing built around visibility, qualified traffic, and measurable business growth. SSA Soft provides digital marketing services combining SEO, PPC, content marketing, and social media strategies with technical expertise and data-driven execution. Turn disconnected marketing activities into a strategy designed around your customers and goals.",
    cta: { label: "Talk to a Marketing Strategist", href: "/contact-us/" },
    cards: [
      { label: "Marketing Strategy", icon: Target },
      { label: "Multi-Channel Reach", icon: Network },
      { label: "Lead Generation", icon: Magnet },
      { label: "Campaign Analytics", icon: BarChart3 },
    ],
  },
  why: {
    kicker: "- Why Digital Marketing?",
    title: "Turn [Separate Marketing Channels Into a] Growth Strategy",
    paragraphs: [
      "Digital marketing works best when search, content, advertising, social media, your website, and performance data support the same business objective.",
      "Running individual campaigns without a clear strategy can generate activity without creating meaningful progress. Businesses may attract traffic that does not convert, spend advertising budget without accurate tracking, publish content without search visibility, or maintain social channels without connecting engagement to the customer journey.",
      "Professional digital marketing services bring these activities together around the audiences you need to reach and the actions you want them to take.",
      "At SSA Soft, the goal is not to use every available marketing channel. It is to identify the channels that make sense for your market, customers, goals, and available resources, then measure what happens and improve the strategy over time.",
    ],
    card: {
      title: "Grow Your Business with Results-Driven Digital Marketing",
      image: "/images/dm-why-card.webp",
      items: [
        "Digital Marketing Strategy",
        "Multi-Channel Marketing",
        "Paid Advertising & Lead Generation",
        "Analytics & Campaign Optimization",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Digital Marketing Services] We Provide",
    text: "SSA Soft provides integrated digital marketing agency services for businesses that need stronger search visibility, targeted traffic, useful content, and more consistent engagement across digital channels.",
    items: [
      {
        title: "Search Engine Optimization Services",
        text: "Improve how your business is discovered through organic search with an SEO strategy built around relevance, technical health, content, and search intent.",
        icon: Search,
      },
      {
        title: "Pay Per Click (PPC) Services",
        text: "Reach people actively searching for relevant products or services with paid campaigns structured around audience intent, budget control, and measurable actions.",
        icon: MousePointerClick,
      },
      {
        title: "Social Media Marketing Services",
        text: "Create a more consistent and purposeful brand presence across the social platforms that matter to your customers.",
        icon: Share2,
      },
      {
        title: "Content Marketing Services",
        text: "Turn business expertise, customer questions, and search demand into content that supports visibility, trust, and buying decisions.",
        icon: FileText,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "Our Digital Marketing Process",
    text: "A structured process keeps marketing activity connected to business priorities and provides a clearer basis for measuring what should be improved.",
    center: {
      title: "Our [Digital Marketing] Process",
      text: "Connecting marketing activity to business priorities and measuring what should be improved.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Discovery & Business Goals",
        text: "We begin by understanding the business, products or services, audiences, current digital presence, existing marketing activity, competitive environment, and the outcomes the strategy needs to support.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Market, Audience & Competitor Research",
        text: "Search behavior, target audiences, competing businesses, existing content, marketing channels, and available performance data are reviewed to identify opportunities and gaps.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Channel & Campaign Strategy",
        text: "The appropriate mix of SEO, PPC, content marketing, and social media is planned according to business objectives rather than automatically spreading resources across every digital channel.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Campaign Setup & Content Execution",
        text: "Required campaigns, content, landing-page recommendations, tracking elements, and supporting marketing assets are prepared around the agreed strategy.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Tracking & Measurement",
        text: "Relevant actions are identified so performance can be evaluated against meaningful metrics rather than impressions, followers, or traffic in isolation.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Optimization",
        text: "Search performance, campaigns, content, audiences, and customer journeys are reviewed to identify what is working, what is underperforming, and where adjustments should be made.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Reporting & Continuous Improvement",
        text: "Performance should lead to decisions. Reporting focuses on relevant results, changes made, lessons from the data, and priorities for the next stage of the strategy.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools",
    title: "[Tools Behind] Our [Digital Marketing Services]",
    text: "Effective digital marketing depends on both strategy and the ability to collect, understand, and act on performance data.",
    // Four quarter cards in one row.
    groups: [
      {
        title: "Search & SEO",
        items: ["Google Search Console", "Semrush", "Ahrefs", "Ubersuggest", "Screaming Frog"],
      },
      { title: "Analytics & Measurement", items: ["Google Analytics 4", "Hotjar"] },
      // The live item reads "Meta Ads ( Ad Manager )".
      { title: "Advertising & Campaign Management", items: ["Meta Ads (Ads Manager)", "Google Ads"] },
      { title: "Content & Social Platforms", items: ["Hootsuite", "Buffer", "Canva"] },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Digital marketing requirements differ according to the way a business attracts customers, sells, and measures growth. SSA Soft's approach can be adapted around different buying journeys, sales cycles, and digital channels.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare & Service Businesses",
        text: "Develop clearer customer journeys around service discovery, educational information, trust, enquiries, and other appropriate conversion actions while respecting industry requirements.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Ecommerce & Retail",
        text: "Connect search visibility, paid acquisition, product and category content, social campaigns, and storefront experiences around customer acquisition and online sales.",
        image: industry("api-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Reach technical and business buyers through search, product-led content, paid campaigns, and nurture journeys that support trials, demos, and longer evaluation cycles.",
        image: industry("ml-saas.png"),
        href: "#",
      },
      {
        title: "B2B & Professional Services",
        text: "Build strategies around higher-consideration services where visibility, expertise, trust, useful content, and qualified lead generation matter more than raw traffic volume.",
        image: industry("ia-professional.webp"),
        href: "#",
      },
      {
        title: "Local & Multi-Location Businesses",
        text: "Support customers searching for businesses, services, and solutions within specific geographic markets through relevant search, content, advertising, and local digital presence.",
        image: industry("dm-local.webp"),
        href: "#",
      },
      {
        title: "Growing Small & Mid-Sized Businesses",
        text: "Prioritize the digital channels most relevant to available resources instead of spreading budget across activities that cannot be effectively maintained or measured.",
        image: industry("dm-smb.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft as Your [Digital Marketing Company?]",
    text: "A digital marketing company should understand more than advertising platforms and publishing calendars. Marketing performance is also affected by the website, landing pages, analytics, integrations, user experience, and the technology supporting the customer journey.",
    image: "/images/ai-why-choose.webp",
    // The live cards split most texts into two paragraphs; they are joined here.
    reasons: [
      {
        title: "Flexible, Scalable Support",
        text: "Marketing requirements change as businesses launch new products, enter new markets, collect more data, develop stronger content libraries, or increase advertising investment. The strategy should be able to evolve with those changes rather than remain tied to a fixed collection of activities.",
      },
      {
        title: "Transparent Reporting",
        text: "Performance information should make it easier to understand what happened and decide what to do next. Reporting should communicate progress, challenges, changes, and priorities clearly rather than hiding strategy behind unnecessary terminology.",
      },
      {
        title: "Connected Web & Marketing Execution",
        text: "Digital marketing does not operate independently from the website people eventually visit. Marketing strategy can therefore consider landing pages, content structure, website performance, user journeys, ecommerce functionality, and other digital touchpoints that may influence campaign effectiveness.",
      },
      {
        title: "Marketing Backed by Technical Capabilities",
        text: "SSA Soft's broader development capabilities create a practical advantage when marketing requirements intersect with websites, ecommerce platforms, analytics, integrations, or other technical systems.",
      },
      {
        title: "Strategy Before Channels",
        text: "We begin with the customer, business objective, and existing digital position before determining which marketing channels should receive attention. The objective is not to sell every service in the digital marketing stack. It is to establish a combination that makes sense for the business.",
      },
      {
        title: "Business Metrics Over Vanity Metrics",
        text: "Traffic, impressions, clicks, rankings, and engagement can provide useful information, but they should be interpreted in the context of the outcomes the business actually needs. Campaign measurement is therefore structured around relevant actions and progress rather than attractive dashboard numbers alone.",
      },
    ],
  },
  cta: {
    title: "Ready to Build a Smarter Digital Marketing Strategy?",
    text: "More marketing activity is not always the answer. The better starting point is understanding which channels can reach the right audience, where opportunities are being missed, and how performance will be measured.\n\nWhether you need stronger organic visibility, more targeted paid campaigns, better content, a consistent social presence, or a coordinated strategy across multiple channels, SSA Soft can help build your digital marketing services around the goals that matter to your business.",
    button: { label: "Talk to a Digital Marketing Strategist", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What are digital marketing services?",
        a: "Digital marketing services help businesses promote products or services and connect with potential customers through digital channels. Depending on the strategy, this may include search engine optimization, paid advertising, content marketing, social media marketing, analytics, and other activities that support visibility, engagement, leads, or sales.",
      },
      {
        q: "What services should a digital marketing agency provide?",
        a: "The right services depend on the business rather than a fixed agency package. For many businesses, the core mix includes SEO, PPC, content marketing, and social media marketing, supported by analytics and appropriate website or landing-page improvements. A good strategy should explain why each selected channel is relevant to the target audience and business goal.",
      },
      {
        q: "How do I know which digital marketing services my business needs?",
        a: "Start with the outcome rather than the channel. A business struggling to get discovered through search may require SEO and content. A company that needs immediate access to high-intent demand may benefit from PPC. A brand seeking stronger awareness and engagement may require social media. Many businesses need a coordinated combination. An initial review of goals, audiences, current performance, competition, and available resources should guide the decision.",
      },
      {
        q: "How long does digital marketing take to produce results?",
        a: "Timelines vary significantly by channel, competition, starting position, budget, offer, website, and market. Paid campaigns can begin producing performance data relatively quickly after launch, while organic strategies such as SEO and content generally require more time to build visibility and authority. The appropriate expectation should therefore be established for each channel rather than promising one universal timeline.",
      },
      {
        q: "How much do digital marketing services cost?",
        a: "Digital marketing costs depend on the services involved, competitive environment, campaign scope, advertising spend, content requirements, target markets, and level of ongoing management. A useful estimate should begin with the business objective and required scope rather than selecting a generic package before understanding the strategy.",
      },
      {
        q: "Is hiring a digital marketing agency better than building an in-house team?",
        a: "The right model depends on the company's size, internal skills, workload, and long-term requirements. An in-house team can provide deep day-to-day brand knowledge, while an agency can provide access to specialists across multiple disciplines without requiring the business to hire separately for each function. Some organizations use a hybrid model in which an external team supports internal marketing staff in specialist areas.",
      },
      {
        q: "Can SSA Soft support website changes required by digital marketing campaigns?",
        a: "Because SSA Soft's broader capabilities include web and software development, marketing requirements that involve landing pages, website functionality, ecommerce experiences, integrations, or other technical work can be evaluated alongside the marketing strategy.",
      },
    ],
  },
};

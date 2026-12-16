import {
  BarChart3,
  BookOpen,
  ClipboardList,
  Image,
  Megaphone,
  Search,
  Share2,
  Sparkles,
  Target,
  LayoutTemplate,
  PenLine,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const contentMarketing: AiPageContent = {
  path: "/services/digital-marketing/content-marketing/",
  meta: {
    title: "Content Marketing Services | Help Buyers Decide | SSA Soft",
    description:
      "Answer the questions buyers ask before they choose. SSA Soft's content marketing services shape useful articles, guides and web copy. Let's plan your content.",
  },
  hero: {
    title: "Content Marketing Services for\nSearch, [Social & AI Discovery]",
    inlineGradient: true,
    text: "People no longer discover businesses through Google alone. They search, scroll, compare, and increasingly ask AI platforms for answers and recommendations. SSA Soft provides content marketing services that combine audience research, original expertise, search intent, AI-assisted workflows, and multi-channel distribution to create useful content that can be discovered, understood, and trusted across today's digital landscape.",
    cta: { label: "Build My Content Strategy", href: "/contact-us/" },
    cards: [
      { label: "Search Intent", icon: Search },
      { label: "Social Content", icon: Share2 },
      { label: "AI Discovery", icon: Sparkles },
      { label: "Content Strategy", icon: Target },
    ],
  },
  why: {
    kicker: "- Why Content Marketing",
    title: "Your [Audience Is Searching in More] Places Than One",
    paragraphs: [
      "Search behavior is no longer limited to a traditional Google results page. People discover information through search engines, social platforms, videos, communities, and AI-assisted experiences. Your content therefore needs to do more than target keywords—it should answer real questions, demonstrate genuine expertise, and make your brand easier to understand across the channels where discovery happens.",
      "AI can also make content production faster, but faster publishing does not automatically create better marketing. SSA Soft uses AI where it improves research and workflows while keeping strategy, factual accuracy, brand context, original insight, and editorial judgment at the center of the content process.",
    ],
    card: {
      title: "Create Content That Gets Discovered Everywhere",
      // The live page reuses the WordPress page's card image.
      image: "/images/wp-why-card.webp",
      items: [
        "Search-Optimized Content",
        "Social Media Content",
        "AI Search Optimization",
        "Content Strategy & Distribution",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Content Marketing Services] Built for Modern Discovery",
    text: "Different businesses need different content. SSA Soft's content marketing services are shaped around your audience, business objectives, existing content, search opportunities, and the channels where that content can create the most value.",
    items: [
      {
        title: "Content Strategy & Planning",
        text: "Audience research, content goals, topic priorities, customer journey, channel selection, and editorial planning.",
        icon: ClipboardList,
      },
      {
        title: "Blog & Article Content",
        text: "Research-led blogs, educational articles, thought leadership, and search-focused content built around real audience questions.",
        icon: PenLine,
      },
      {
        title: "SEO Content Optimization",
        text: "Optimize existing and new content for search intent, topical relevance, internal linking, structure, and organic discoverability without turning every page into keyword-stuffed copy.",
        icon: Search,
      },
      {
        title: "Website & Landing Page Content",
        text: "Create clear service, product, solution, campaign, and commercial content that explains what the business offers and who it is for.",
        icon: LayoutTemplate,
      },
      {
        title: "Case Studies, Guides & Whitepapers",
        text: "Develop deeper credibility-building content such as case studies, reports, ebooks, guides, whitepapers, and other high-value resources.",
        icon: BookOpen,
      },
      {
        title: "Visual & Multimedia Content",
        text: "Turn complex ideas into infographics, visual explainers, carousels, scripts, and other supporting content formats where visual communication is more effective than text alone.",
        icon: Image,
      },
      {
        title: "Social & Campaign Content",
        text: "Create content assets for social media, email, launches, promotions, and campaigns while keeping full channel management under the relevant marketing service.",
        icon: Megaphone,
      },
      {
        title: "Content Performance & Optimization",
        text: "Measure how content performs across search, engagement, traffic, and other relevant signals, then decide what should be updated, consolidated, expanded, redistributed, or retired.",
        icon: BarChart3,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "How SSA Soft Builds Your Content Strategy",
    text: "A strong content strategy connects what your audience needs with what your business is qualified to explain. Our process moves from research and planning into creation, distribution, measurement, and continuous improvement.",
    center: {
      title: "Our [Content Strategy] Process",
      text: "Connecting audience needs with business expertise through research, creation, distribution, and measurement.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Business & Audience Discovery",
        text: "We review your business, products or services, target audiences, brand positioning, customer questions, existing marketing channels, and the role content needs to play.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Content Audit & Gap Analysis",
        text: "We audit every existing page for relevance, quality, duplication, and performance, and flag exactly what's helping you and what's holding you back.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Research & Opportunity Mapping",
        text: "Audience questions, search behavior, competitors, topic gaps, customer journey stages, and content formats are researched to identify opportunities worth pursuing.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Content Strategy & Editorial Planning",
        text: "We turn all of it into a practical roadmap: topics, formats, briefs, publishing dates, and the success metric for each piece.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Content Creation & Review",
        text: "Content is researched, written, designed, edited, and reviewed for clarity, accuracy, brand alignment, usefulness, and the requirements of its intended channel.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Publishing & Distribution",
        text: "Approved content is published and supported through the channels that make sense for its purpose, rather than assuming publication alone will create visibility.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Measurement & Optimization",
        text: "Performance is reviewed over time to understand which topics, formats, pages, and channels are working. Those insights guide future creation, updates, consolidation, and distribution decisions.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools",
    title: "[Tools Behind] Our [Content Marketing Workflow]",
    text: "We use research, analytics, AI-assisted, and publishing tools to uncover content opportunities, support efficient workflows, and make better decisions at every stage of the content marketing process.",
    // Four quarter cards in one row.
    groups: [
      { title: "Search & Content Research", items: ["Semrush", "Ahrefs", "Google Trends", "Google Search Console"] },
      { title: "AI & Content Workflow", items: ["ChatGPT", "Claude", "Perplexity", "Grammarly"] },
      { title: "Content Creation & Design", items: ["Canva", "CapCut"] },
      { title: "Analytics & Publishing", items: ["Google Analytics 4", "WordPress", "Buffer", "Mailchimp"] },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Content requirements change with audience knowledge, buying cycles, product complexity, regulation, and the amount of information customers need before making a decision.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    // The live Professional Services card shows a real estate image; a professional services image is used here.
    items: [
      {
        title: "Healthcare",
        text: "Develop clear and carefully researched content around services, patient education, common questions, and relevant topics while keeping accuracy and trust central.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Ecommerce & Retail",
        text: "Support categories, products, buying guides, comparisons, educational content, campaign assets, and customer questions throughout the shopping journey.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Explain software products, technical capabilities, integrations, use cases, comparisons, industry problems, and complex solutions in language the intended audience can understand.",
        image: industry("ml-saas.png"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Turn expertise into useful service content, guides, insights, case studies, and educational resources that help prospective clients understand complex decisions.",
        image: industry("ia-professional.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Create neighborhood content, buyer and seller education, market resources, property-related guides, and supporting content around different stages of the real estate journey.",
        image: industry("mvp-real-estate.png"),
        href: "#",
      },
      {
        title: "B2B & Manufacturing",
        text: "Explain specialized products, applications, technical capabilities, industries, use cases, processes, and purchasing considerations for professional buyers.",
        image: industry("cm-b2b.webp"),
        href: "#",
      },
      {
        title: "Local Businesses",
        text: "Develop service, location, educational, and campaign content around the needs and questions of customers within relevant local markets.",
        image: industry("cm-local.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    // The live heading reads "Why Choose SSA Soft as Your for Content Marketing".
    title: "Why Choose SSA Soft [for Content Marketing?]",
    text: "Choosing a content marketing agency should involve more than comparing how many articles are included each month. Businesses need a partner that can determine what deserves to be created, connect content with the wider marketing strategy, and improve it using actual performance data.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Decisions Based on Performance",
        text: "Published content is not automatically finished. We use available performance data to identify what should be expanded, updated, consolidated, redistributed, or approached differently.",
      },
      {
        title: "More Than Blog Production",
        text: "SSA Soft can support website content, articles, case studies, guides, whitepapers, visual assets, campaign content, and other formats when the strategy requires them.",
      },
      {
        title: "Human-Led Research and Editorial Review",
        text: "Research and AI tools can support workflows, but useful content still requires judgment, context, factual review, clear writing, and an understanding of the audience and brand behind it.",
      },
      {
        title: "Strategy Before Content Volume",
        text: "We do not begin with a target number of posts. Content priorities are based on audience needs, business objectives, existing gaps, and the role each piece needs to play.",
      },
      {
        title: "Audience and Search Intent Together",
        text: "Customer journey research helps identify where someone is in the decision process, while search intent helps clarify what they need at that moment. We use both when planning content opportunities.",
      },
      {
        title: "SEO and Content Expertise",
        text: "Content and organic search frequently overlap. Our SEO capabilities help connect content planning with search demand, topic structure, internal linking, optimization, and organic visibility without turning every piece into keyword-driven copy.",
      },
    ],
  },
  cta: {
    title: "Ready to Get Found, Read, and Remembered?",
    text: "Tell us what you're trying to achieve: more qualified traffic, stronger authority, better-performing pages, or content that finally has a strategy behind it. We'll review where you stand today and show you the opportunities worth pursuing first. No obligation, no templated pitch.",
    button: { label: "Book a Free Consultation", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What do content marketing services include?",
        a: "Content marketing services can include audience research, content strategy, topic research, content creation, SEO optimization, editorial planning, visual content, distribution, performance analysis, and ongoing content improvement. The right mix depends on the business and its audience.",
      },
      {
        q: "What is the difference between content marketing and content writing?",
        a: "Content writing is the creation of written material. Content marketing is broader: it determines what should be created, who it is for, why it matters, how it will be distributed, and how its performance will be evaluated.",
      },
      {
        q: "How does content marketing work with SEO?",
        a: "SEO can identify relevant search demand, keyword relationships, intent, technical requirements, and organic opportunities. Content marketing uses those insights alongside audience and customer-journey research to create useful content. Neither service should be treated as a substitute for the other.",
      },
      {
        q: "Do you only create new content?",
        a: "No. Existing content may have more potential than another new article. Depending on the situation, content can be refreshed, expanded, consolidated, restructured, repositioned, or removed when that creates a clearer and more useful content library.",
      },
      {
        q: "How do you measure content marketing performance?",
        a: "Measurement depends on the purpose of the content. Relevant indicators can include organic visibility, qualified traffic, engagement, content consumption, assisted journeys, campaign performance, downloads, and other actions connected with the specific objective of each asset.",
      },
    ],
  },
};

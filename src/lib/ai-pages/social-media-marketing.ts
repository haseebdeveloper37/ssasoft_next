import {
  BarChart3,
  CalendarDays,
  Megaphone,
  MessagesSquare,
  Palette,
  Settings2,
  Target,
  Users,
  UserSearch,
  Compass,
  PenTool,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const socialMediaMarketing: AiPageContent = {
  path: "/services/digital-marketing/social-media-marketing/",
  meta: {
    title: "Social Media Marketing Services | Worth Following | SSA Soft",
    description:
      "Give people a reason to follow your brand. SSA Soft's social media marketing services align channel strategy, creative campaigns and engagement. Let's talk.",
  },
  hero: {
    title: "Social Media Marketing [Services Built\nAround Your Audience]",
    text: "SSA Soft provides social media marketing services that help businesses reach the right audiences, maintain a consistent presence, and build meaningful engagement across relevant social platforms. From strategy and content planning to account management, paid campaigns, and performance analysis, we focus on what your audience responds to instead of posting without a clear purpose.",
    cta: { label: "Build My Social Media Strategy", href: "/contact-us/" },
    cards: [
      { label: "Audience Insights", icon: UserSearch },
      { label: "Social Strategy", icon: Compass },
      { label: "Content Creation", icon: PenTool },
      { label: "Community Growth", icon: Users },
    ],
  },
  why: {
    kicker: "- Why Social Media Marketing",
    title: "Why [Social Media Marketing Needs More] Than Posting",
    paragraphs: [
      "Publishing regularly does not automatically create an effective social media presence. The platform, audience, message, content format, timing, and objective all influence whether people notice a brand, engage with it, or simply scroll past. A strong strategy connects these decisions instead of treating every channel the same.",
      "Social media also changes quickly. Audience behavior, content formats, algorithms, advertising options, and platform trends continue to evolve. Effective social media marketing requires ongoing planning, testing, measurement, and adjustment so your presence remains relevant to both your audience and your business.",
    ],
    card: {
      title: "Build Social Media Strategies Around Your Audience",
      image: "/images/smm-why-card.webp",
      items: [
        "Audience Research & Targeting",
        "Social Media Strategy",
        "Content Creation & Publishing",
        "Community Engagement & Growth",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[What Social Media Marketing Services Does Your] Business Actually Need?",
    text: "Every business does not need the same platforms, posting frequency, content mix, or advertising strategy. Our social media marketing services are built around your audience, goals, existing presence, and the role social media plays in your wider digital strategy.",
    items: [
      {
        // The title is hidden on the live page.
        title: "Social Media Strategy",
        text: "Define your target audience, business objectives, content direction, platform priorities, competitive landscape, and measurable goals before deciding what to publish.",
        icon: Target,
      },
      {
        title: "Social Media Management Services",
        text: "Keep your accounts active and organized through content scheduling, publishing, profile management, ongoing monitoring, and coordinated day-to-day social media activity.",
        icon: Settings2,
      },
      {
        title: "Social Media Content Planning",
        text: "Plan topics, campaign themes, formats, messaging, and publishing calendars around what your audience needs and how they interact with each platform.",
        icon: CalendarDays,
      },
      {
        title: "Social Media Content Creation",
        text: "Develop platform-appropriate graphics, captions, short-form content, campaign creatives, and branded assets designed to communicate clearly and maintain a consistent brand presence.",
        icon: Palette,
      },
      {
        title: "Community Management & Engagement",
        text: "Monitor conversations, comments, audience responses, and community activity so your brand can participate consistently rather than treating social media as one-way communication.",
        icon: MessagesSquare,
      },
      {
        title: "Paid Social Media Advertising",
        text: "Plan and manage targeted campaigns across relevant platforms using audience segmentation, campaign objectives, creative testing, budget control, and ongoing performance optimization.",
        icon: Megaphone,
      },
      {
        title: "Social Media Analytics & Reporting",
        text: "Track reach, engagement, audience growth, traffic, campaign performance, and other relevant metrics to understand what is working and where the strategy needs to improve.",
        icon: BarChart3,
      },
    ],
  },
  process: {
    kicker: "- Process",
    title: "How SSA Soft Builds Your Social Media Strategy",
    text: "A useful social media strategy starts with understanding who you want to reach and why they should pay attention. From there, content, channels, campaigns, and measurement can be planned around clear priorities.",
    center: {
      title: "Our [Social Media Strategy] Process",
      text: "Planning audiences, content, channels, campaigns, and measurement around clear priorities.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Business & Audience Discovery",
        text: "Business goals, target customers, current social presence, competitors, brand positioning, and existing marketing activity are reviewed before building the strategy.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Platform & Competitor Analysis",
        text: "We assess where your audience is most relevant, how competitors use those platforms, and which channels deserve priority instead of assuming your business needs to be everywhere.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Content & Campaign Planning",
        text: "Content themes, formats, publishing frequency, campaign ideas, audience needs, and platform-specific messaging are organized into a practical plan.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Creative Development",
        text: "Graphics, copy, videos, campaign assets, and supporting content are prepared around the requirements and behavior of each selected platform.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Publishing & Campaign Management",
        text: "Organic content and paid campaigns are scheduled, launched, monitored, and managed according to the agreed strategy.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Performance Analysis",
        text: "Reach, engagement, audience response, traffic, advertising metrics, and content performance are reviewed to identify patterns and opportunities.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Continuous Optimization",
        text: "Content direction, campaign targeting, formats, creative approaches, and platform priorities are refined based on actual performance rather than assumptions.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Platforms",
    title: "[Social Media Platforms] We Support",
    text: "The right platform depends on your audience and business model. SSA Soft helps businesses focus their efforts where the strongest opportunities exist rather than maintaining accounts simply because a platform is popular.",
    // One full-width card, items in rows of four.
    groups: [
      {
        title: "Platforms",
        cols: 4,
        items: ["Facebook", "Instagram", "LinkedIn", "Pinterest", "TikTok", "YouTube", "X"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Different industries require different social strategies because audience behavior, buying cycles, content expectations, and platform preferences vary significantly.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Communicate services, educational information, practice updates, and audience-focused content while maintaining clear and responsible messaging.",
        image: industry("si-healthcare.webp"),
        href: "#",
      },
      {
        title: "Ecommerce & Retail",
        text: "Promote products, collections, campaigns, launches, seasonal offers, educational content, and customer-focused creative across relevant social platforms.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Build awareness around products, capabilities, use cases, expertise, updates, and industry problems while supporting longer B2B decision journeys.",
        image: industry("ml-saas.png"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Promote listings, communities, market information, educational content, property insights, and agent or brokerage visibility.",
        image: industry("lam-real-estate.png"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Use educational content, expertise, company updates, and relevant industry conversations to strengthen visibility and professional credibility.",
        image: industry("cna-professional.webp"),
        href: "#",
      },
      {
        title: "Local Businesses",
        text: "Stay visible within local communities through consistent content, promotions, updates, audience interaction, and location-relevant campaigns.",
        image: industry("smm-local.webp"),
        href: "#",
      },
      {
        title: "B2B & Manufacturing",
        text: "Reach specialized buyers with product knowledge, applications, capabilities, industry expertise, company developments, and professional content.",
        image: industry("smm-b2b.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft for [Social Media Marketing?]",
    text: "Choosing a social media marketing agency should involve more than comparing how many posts are included in a monthly package. Businesses need a partner that understands the audience, connects activity to a strategy, explains the reasoning behind decisions, and measures how content and campaigns perform.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Clear Performance Reporting",
        text: "We focus on metrics that explain what is actually happening—such as reach, engagement, audience response, traffic, and campaign performance—rather than presenting follower counts as the only measure of progress.",
      },
      {
        title: "Wider Digital Marketing Expertise",
        text: "Social media does not operate in isolation. SSA Soft's capabilities across SEO, websites, ecommerce, analytics, and digital marketing help connect social activity with the rest of your digital presence.",
      },
      {
        title: "Content Connected to Your Brand",
        text: "Messaging, creative direction, tone, and campaigns are developed around your business rather than relying on interchangeable templates that could belong to any company.",
      },
      {
        title: "Strategy Before Posting",
        text: "Content begins with audience, platform, objective, and message rather than filling a calendar simply to maintain posting frequency.",
      },
      {
        title: "Platform Decisions Based on Your Audience",
        text: "Not every company needs Facebook, Instagram, LinkedIn, TikTok, and every new platform. We prioritize the channels that make sense for your business and audience.",
      },
      {
        title: "Organic and Paid Marketing Together",
        text: "Organic content helps maintain presence and engagement, while paid campaigns can expand targeted reach. Both can be planned as connected parts of the same social strategy.",
      },
    ],
  },
  cta: {
    title: "Build a Social Media Presence With a Clear Purpose",
    text: "Social media should not become a cycle of creating posts simply because your business is expected to stay active. The right strategy defines who you want to reach, which platforms matter, what content deserves to be created, and how performance will be evaluated.\n\nSSA Soft can help plan, manage, and improve your social media presence around those priorities.",
    button: { label: "Build My Social Media Strategy", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What do social media marketing services include?",
        a: "They can include audience research, strategy, content planning and creation, account management, community engagement, paid advertising, campaign optimization, and performance reporting. The exact mix should depend on your business and target audience.",
      },
      {
        q: "What is the difference between social media marketing and social media management?",
        a: "Social media management services focus mainly on maintaining and operating social accounts, including publishing and monitoring. Social media marketing is broader and can also include strategy, campaigns, audience targeting, paid advertising, and performance optimization.",
      },
      {
        q: "Which social media platforms should my business use?",
        a: "The right platforms depend on where your customers spend time and how they consume information. A B2B company may prioritize LinkedIn, while a visually driven consumer brand may find greater opportunities on Instagram or TikTok. Being active everywhere is not automatically better.",
      },
      {
        q: "How do you measure social media marketing performance?",
        a: "Relevant metrics can include reach, impressions, engagement, audience growth, website traffic, video performance, advertising metrics, and other actions connected with campaign objectives. The metrics used should reflect what the campaign is designed to achieve.",
      },
      {
        q: "How long does social media marketing take to show progress?",
        a: "Organic social media usually develops through consistent publishing, audience learning, testing, and refinement over time. Paid campaigns can generate performance data sooner, but meaningful optimization still requires enough data to understand which audiences, messages, and creatives perform best.",
      },
    ],
  },
};

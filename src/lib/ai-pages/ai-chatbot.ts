import {
  BookOpen,
  Bot,
  BotMessageSquare,
  Building2,
  Globe,
  Headset,
  Lightbulb,
  Magnet,
  MessagesSquare,
  Plug,
  Smartphone,
  Target,
  Wrench,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const aiChatbot: AiPageContent = {
  path: "/services/ai-development/ai-chatbot/",
  meta: {
    title: "AI Chatbot Development Services | Beyond FAQs",
    description:
      "SSA Soft's AI chatbot development services help you answer customer questions, capture leads, and connect to business data. Discuss your chatbot project.",
  },
  hero: {
    title: "AI Chatbot [Development] Services",
    text: "Turn customer questions, support requests, and website visits into faster, more useful conversations. SSA Soft builds custom AI chatbots that answer from your approved knowledge, capture leads, support customers, connect with your business systems, and hand complex cases to your team when human help is needed.",
    cta: { label: "Build Your AI Chatbot", href: "/contact-us/" },
    cards: [
      { label: "AI Chatbots", icon: BotMessageSquare },
      { label: "24/7 Support", icon: Headset },
      { label: "Lead Generation", icon: Magnet },
      { label: "Smart Conversations", icon: MessagesSquare },
    ],
  },
  why: {
    kicker: "- Why AI Chatbots",
    title: "Why [AI ChatBot] Matter",
    paragraphs: [
      "AI chatbots create faster, more helpful conversations across websites, apps, portals, and customer support channels. A well-built chatbot can answer common questions, guide visitors, collect lead details, support orders, search company knowledge, and route complex requests to the right place.",
      "For businesses, this means better customer experience, stronger lead handling, smoother support workflows, and more consistent communication across every digital touchpoint.",
    ],
    card: {
      title: "Turn Conversations into Business Growth",
      image: "/images/ai-chatbot-why-card.webp",
      items: ["Customer Support Chatbots", "Lead Generation", "RAG-Based Knowledge", "CRM & Helpdesk Integration"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[AI Chatbot Development] Services We Provide",
    text: "SSA Soft builds custom AI chatbots around your users, business goals, support workflows, and existing systems.",
    items: [
      {
        title: "AI Chatbot Consulting",
        text: "We help you define the right chatbot use case, user journey, data needs, integrations, and success goals. This is useful when you know your business needs automation but are not sure what type of chatbot to build first.",
        icon: Lightbulb,
      },
      {
        title: "Custom AI Chatbot Development",
        text: "We build custom AI chatbots for websites, mobile apps, SaaS platforms, customer portals, ecommerce stores, and internal systems. Your chatbot can answer questions, guide users, collect information, support tasks, and connect with your business tools.",
        icon: Bot,
      },
      {
        title: "Website Chatbot Development",
        text: "We build chatbot development solutions for websites that help visitors get answers, find services, submit inquiries, book calls, or connect with sales. This is useful for businesses that lose leads because visitors leave before speaking to someone.",
        icon: Globe,
      },
      {
        title: "AI Chatbot App Development",
        text: "We build chatbot features for mobile apps and web applications. This can support onboarding, product help, customer support, booking, account assistance, and in-app knowledge search.",
        icon: Smartphone,
      },
      {
        title: "Customer Support Chatbots",
        text: "We build AI chatbots that answer FAQs, classify issues, collect support details, suggest next steps, and hand off complex requests to support teams. This helps reduce ticket pressure and improve response time.",
        icon: Headset,
      },
      {
        title: "Sales and Lead Generation Chatbots",
        text: "We build chatbots that engage visitors, ask qualifying questions, recommend services, capture contact details, and route leads to the right team. This helps your business respond faster and reduce missed opportunities.",
        icon: Target,
      },
      {
        title: "RAG-Based Knowledge Chatbots",
        text: "We build chatbots that connect with approved company knowledge, documents, policies, FAQs, product data, or help center content. This helps improve answer quality and keeps responses grounded in your own information.",
        icon: BookOpen,
      },
      {
        title: "Enterprise AI Chatbot Development",
        text: "We build enterprise chatbot solutions with stronger controls, system integrations, user roles, analytics, security planning, and scalable deployment. This is useful for companies that need chatbots across departments, products, or customer channels.",
        icon: Building2,
      },
      {
        title: "Chatbot Integration Services",
        text: "We integrate AI chatbots with CRMs, ERPs, helpdesk systems, websites, mobile apps, databases, APIs, knowledge bases, ecommerce platforms, and internal tools. A chatbot becomes more useful when it works with your real systems.",
        icon: Plug,
      },
      {
        title: "Chatbot Maintenance and Improvement",
        text: "We support chatbot updates, response improvements, knowledge base changes, analytics review, bug fixes, and workflow improvements after launch. A good chatbot should improve as your business and customer questions change.",
        icon: Wrench,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our AI Chatbot Development Process",
    text: "SSA Soft follows a practical process to build chatbots that are useful, accurate, and easy to manage.",
    center: {
      title: "Our [AI Chatbot Development] Process",
      text: "SSA Soft follows a practical process to build chatbots that are useful, accurate, and easy to manage.",
    },
    // Same 7-point ring as the AI Development page.
    steps: [
      {
        title: "Understand the Conversation Goal",
        text: "We start with the reason why you need a chatbot. This may support automation, lead capture, ecommerce assistance, internal helpdesk, user onboarding, or knowledge search.",
        icon: icon("workflow-1.svg"),
        size: 40,
        angle: -55,
      },
      {
        title: "Map User Questions and Workflows",
        text: "We identify what users ask, what answers they need, when the chatbot should collect information, and when a human should take over.",
        icon: icon("collaboration.png"),
        size: 40,
        angle: -8,
      },
      {
        title: "Review Knowledge and Data Sources",
        text: "We review your FAQs, help center, product data, policies, documents, CRM data, support records, or internal knowledge base.",
        icon: icon("interconnectivity-1.svg"),
        size: 40,
        angle: 41,
      },
      {
        title: "Design the Chatbot Experience",
        text: "We plan conversation flow, tone, fallback messages, handoff rules, lead capture steps, and user experience. The chatbot should feel helpful, not confusing.",
        icon: icon("chatbot-1.png"),
        size: 38,
        angle: 90,
      },
      {
        title: "Build and Integrate",
        text: "We develop the chatbot and connect it with your website, app, CRM, helpdesk, database, knowledge base, ecommerce system, or internal software.",
        icon: icon("puzzle-1.png"),
        size: 40,
        angle: 139,
      },
      {
        title: "Test Responses and Edge Cases",
        text: "We test real user questions, incorrect inputs, unclear requests, sensitive topics, fallback behavior, and handoff flows.",
        icon: icon("search.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Launch, Monitor, and Improve",
        text: "We launch the chatbot, review conversation analytics, improve answers, update knowledge, and refine workflows over time.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[AI Chatbot Capabilities] And [Technologies]",
    text: "The right chatbot setup depends on your use case, data, integrations, support volume, security needs, and business goals.",
    groups: [
      {
        title: "AI ChatBot Capabilities",
        cols: 4,
        items: [
          "Natural Language Understanding",
          "Entity Extraction",
          "RAG-Based Responses",
          "Human Handoff",
          "Ticket Collection",
          "Multilingual Support",
          "Intent Detection",
          "Knowledge Search",
          "Lead Qualification",
          "FAQ Automation",
          "Conversation Analytics",
          "CRM and Helpdesk Integration",
        ],
      },
      {
        title: "Tools, Frameworks, and Platforms",
        cols: 2,
        items: [
          "OpenAI",
          "Anthropic",
          "Python",
          "AWS",
          "Docker",
          "Google Gemini",
          "LangChain",
          "APIs",
          "Microsoft Azure",
          "Kubernetes",
        ],
      },
      {
        title: "Integration Targets",
        cols: 2,
        items: [
          "Websites",
          "Web Applications",
          "Helpdesk Systems",
          "Knowledge Bases",
          "Customer Portals",
          "Mobile Apps",
          "CRMs",
          "Ecommerce Platforms",
          "Databases",
          "Internal Business Systems",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "AI chatbots can support any business that handles repeated questions, customer conversations, lead inquiries, support requests, or internal knowledge.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Retail and Ecommerce",
        text: "Product questions, order tracking, returns, recommendations, cart support, and customer service automation.",
        image: industry("chatbot-retail.webp"),
        href: "#",
      },
      {
        title: "Healthcare",
        text: "Appointment support, patient intake guidance, document help, general support routing, and internal knowledge access.",
        image: industry("chatbot-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance and Fintech",
        text: "Account questions, service guidance, document collection, claim or request routing, and customer support automation.",
        image: industry("chatbot-fintech.webp"),
        href: "#",
      },
      {
        title: "Insurance",
        text: "Policy questions, claim support, document collection, customer routing, and follow-up assistance.",
        // The live page uses this photo for Insurance too.
        image: industry("manufacturing-2.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Property inquiries, lead qualification, viewing requests, buyer preferences, and agent handoff.",
        image: industry("chatbot-real-estate.png"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "User onboarding, product help, documentation search, support automation, and in-app assistance.",
        image: industry("chatbot-saas.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Admissions questions, course guidance, student support, scheduling help, and internal FAQ automation.",
        image: industry("chatbot-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Lead capture, service questions, consultation booking, document guidance, and client support.",
        image: industry("chatbot-professional.webp"),
        href: "#",
      },
      {
        title: "Manufacturing and Logistics",
        text: "Order updates, shipment support, internal helpdesk, vendor questions, and operational request routing.",
        image: industry("chatbot-manufacturing.png"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we work",
    title: "Why Choose [SSA Soft]",
    text: "Choosing an AI chatbot development company is not only about building a chat window. It is about building a chatbot that fits your business, answers accurately, and connects with the systems your team already uses.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Accurate Answers From Approved Knowledge",
        text: "We can build chatbots that use your approved documents, FAQs, policies, product data, and knowledge base instead of giving unsupported answers.",
      },
      {
        title: "Human Handoff Where It Matters",
        text: "Not every conversation should stay with a chatbot. We design clear handoff paths for complex, urgent, or sensitive cases.",
      },
      {
        title: "Clear Analytics and Long-Term Improvement",
        text: "We help you track chatbot performance, repeated questions, failed responses, lead quality, handoff rates, and support improvement opportunities.",
      },
      {
        title: "Built Around Your Business Workflow",
        text: "We do not start with a generic bot. We start with your users, support process, sales journey, data sources, and business goals.",
      },
      {
        title: "Custom Software + AI Expertise",
        text: "SSA Soft combines chatbot development services with custom software, AI development, web apps, mobile apps, SaaS products, cloud, and integrations.",
      },
      {
        title: "Designed for Small, Medium, and Enterprise Businesses",
        text: "A small business may need a website chatbot for leads and FAQs. A growing company may need CRM and support integration. An enterprise may need secure workflows, analytics, and multi-department chatbot support.",
      },
    ],
  },
  cta: {
    title: "Turn Conversations Into Business Outcomes",
    text: "Every customer message, website visit, and support request is a chance to move the relationship forward. SSA Soft builds AI chatbots that help businesses qualify leads, organize requests, improve response consistency, and connect conversations with the systems teams already use.",
    button: { label: "Start Your Chatbot Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How is an AI chatbot different from a basic chatbot?",
        a: "A basic chatbot follows fixed scripts and rules. An AI chatbot can understand natural language, respond more flexibly, search approved knowledge, and support more complex conversations.",
      },
      {
        q: "Can an AI chatbot connect with our CRM or helpdesk?",
        a: "Yes. AI chatbots can integrate with CRMs, helpdesk systems, ecommerce platforms, databases, APIs, knowledge bases, customer portals, and internal business tools.",
      },
      {
        q: "Can a chatbot help with lead generation?",
        a: "Yes. A sales chatbot can ask qualifying questions, collect contact details, recommend services, and route leads to the right person or team.",
      },
      {
        q: "Is AI chatbot development useful for small businesses?",
        a: "Yes. Small businesses can start with a focused chatbot for FAQs, lead capture, appointment booking, or website support. The solution can grow over time.",
      },
      {
        q: "Does SSA Soft support chatbot maintenance after launch?",
        a: "Yes. SSA Soft can support chatbot updates, knowledge base improvements, response tuning, integration changes, analytics review, and ongoing performance improvements.",
      },
    ],
  },
};

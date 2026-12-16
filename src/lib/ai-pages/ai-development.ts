import { Bot, Brain, Cog, Languages, Lightbulb, MessageSquare, Repeat, ScanEye, Sparkles, TrendingUp } from "lucide-react";
import type { AiPageContent } from "./types";

const sub = (slug: string) => `/services/ai-development/${slug}/`;
const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (name: string) => `/images/ai-industries/${name}.webp`;

export const aiDevelopment: AiPageContent = {
  path: "/services/ai-development/",
  meta: {
    title: "AI Development Services",
    description:
      "SSA Soft builds practical AI solutions that automate work, improve decisions and turn business data into useful action.",
  },
  hero: {
    title: "AI Development\nServices for [Smarter Business] Growth",
    text: "Build practical AI solutions that help your business automate work, improve decisions, and turn data into useful action. SSA Soft provides AI development services for companies that want intelligent software, smarter workflows, and scalable digital systems built around real business needs.",
    cta: { label: "Talk to an AI Consultant", href: "/contact-us/" },
    cards: [
      { label: "AI Agents", icon: "agents" },
      { label: "Automation", icon: "automation" },
      { label: "Analytics", icon: "analytics" },
      { label: "Data Flow", icon: "dataflow" },
    ],
  },
  why: {
    kicker: "- Why AI is needed",
    title: "Why [AI Development] Matters",
    paragraphs: [
      "AI is no longer only about experiments. Businesses now use artificial intelligence to reduce manual work, improve customer support, analyze data faster, automate routine decisions, and create more personalized digital experiences. But AI only works when it is connected to the right business problem.",
      "**SSA Soft** helps businesses identify where AI can create real value, whether that means building an AI chatbot, automating workflows, improving reporting, adding predictive analytics, or creating custom AI software that connects with existing systems.",
      "The goal is not to add AI everywhere. The goal is to build AI solutions that improve how your business works.",
    ],
    card: {
      title: "Transform Your Business with Intelligent AI Solutions",
      image: "/images/ai-why-card.webp",
      items: ["AI Chatbot", "Automating workflows", "Predictive Analytics", "Creating Custom AI Software"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[AI Solutions] We Build",
    text: "SSA Soft develops custom AI solutions for businesses that need automation, intelligence, better data use, and smarter digital products.",
    items: [
      {
        title: "AI Agentic Development",
        text: "Build AI agents that can assist with multi-step tasks, process information, support users, and work across connected systems with defined business rules.",
        href: sub("ai-agent"),
        icon: Bot,
      },
      {
        title: "Generative AI Development Services",
        text: "Create generative AI solutions for content support, document assistance, knowledge search, customer interaction, internal tools, and business workflow improvement.",
        href: sub("generative-ai"),
        icon: Sparkles,
      },
      {
        title: "Predictive Analytics Services",
        text: "Use data models to identify patterns, forecast trends, support planning, and help teams make faster, more informed decisions.",
        href: sub("predictive-analytics"),
        icon: TrendingUp,
      },
      {
        title: "Computer Vision Development Services",
        text: "Develop AI solutions that analyze images, objects, documents, visuals, and patterns for use cases such as inspection, recognition, tracking, and automation.",
        href: sub("computer-vision-development"),
        icon: ScanEye,
      },
      {
        title: "Natural Language Processing Services",
        text: "Build NLP solutions that understand, process, summarize, classify, and respond to human language across text, documents, chats, and support workflows.",
        href: sub("natural-language-processing-nlp"),
        icon: Languages,
      },
      {
        title: "AI Consulting Services",
        text: "Get guidance on AI use cases, feasibility, data readiness, technology selection, implementation planning, and long-term AI adoption.",
        href: sub("ai-consulting"),
        icon: Lightbulb,
      },
      {
        title: "AI Chatbot Development Services",
        text: "Build AI chatbots for customer support, lead handling, internal knowledge access, employee assistance, and workflow-based conversations.",
        href: sub("ai-chatbot"),
        icon: MessageSquare,
      },
      {
        title: "Robotic Process Automation Development Services",
        text: "Improve business efficiency with RPA solutions that automate rule-based tasks and connect repetitive processes across systems.",
        href: sub("robotic-process-automation-rpa"),
        icon: Cog,
      },
      {
        title: "Workflow Automation",
        text: "Create automated workflows that reduce manual handoffs, improve visibility, and help teams move work forward with fewer delays.",
        href: sub("workflow-automation"),
        icon: Repeat,
      },
      {
        title: "Machine Learning Development Services",
        text: "Develop machine learning models and AI-powered applications that support recommendations, classification, forecasting, anomaly detection, and intelligent decision-making.",
        href: sub("machine-learning-development"),
        icon: Brain,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our AI Development Process",
    text: "AI projects need more than coding. They need the right business case, clean data, clear success metrics, secure integrations, and continuous improvement after launch.",
    center: {
      title: "Our [AI Development] Process",
      text: "AI projects need the right business case, clean data, clear success metrics, secure integrations, and continuous improvement after launch.",
    },
    steps: [
      {
        title: "Discover the Business Problem",
        text: "We start by understanding your goals, users, workflows, existing systems, pain points, and where AI can realistically create value.",
        icon: icon("workflow-1.svg"),
        size: 40,
        angle: -55,
      },
      {
        title: "Assess Data and Workflow Readiness",
        text: "We review available data, system access, process gaps, integration needs, and the quality of information required to support the AI solution.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Define the AI Use Case",
        text: "We define the use case, expected outcome, success metrics, model direction, user flow, and technical roadmap.",
        icon: icon("interconnectivity-1.svg"),
        size: 40,
        angle: 41,
      },
      {
        title: "Build a Prototype or MVP",
        text: "We create a focused first version to validate feasibility, user value, data quality, and business impact before scaling.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 90,
      },
      {
        title: "Develop and Integrate the AI Solution",
        text: "We build the AI application, model workflow, chatbot, automation, analytics layer, or software feature and connect it with the required systems.",
        icon: icon("ai-solutions-1.svg"),
        size: 37,
        angle: 139,
      },
      {
        title: "Test, Validate, and Improve",
        text: "We test accuracy, usability, performance, security, user experience, and edge cases before rollout.",
        icon: icon("approval-1.svg"),
        size: 32,
        angle: 188,
      },
      {
        title: "Deploy, Monitor, and Optimize",
        text: "We launch the solution, monitor results, improve performance, support updates, and refine the AI system as business needs evolve.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[AI Technologies] And [Tools]",
    text: "The right technology depends on the business problem. SSA Soft helps choose tools that fit the use case, data environment, budget, and long-term roadmap.",
    groups: [
      { title: "AI Platforms and LLMs", items: ["OpenAI", "Google Gemini", "Anthropic"] },
      {
        title: "AI Development Frameworks",
        items: ["LangChain", "Python", "Machine Learning Frameworks", "AI Model Workflows"],
      },
      {
        title: "AI Capabilities",
        cols: 2,
        items: [
          "Generative AI",
          "Computer Vision",
          "Machine Learning",
          "Recommendation Engines",
          "Predictive Analytics",
          "Intelligent Automation",
          "Natural Language Processing",
        ],
      },
      {
        title: "Cloud and Infrastructure",
        cols: 2,
        items: ["AWS", "Kubernetes", "Microsoft Azure", "Cloud Infrastructure", "DigitalOcean", "CI/CD", "Docker"],
      },
      {
        title: "Integration and Software",
        cols: 2,
        items: [
          "APIs",
          "Dashboards",
          "Custom Software",
          "Business Systems",
          "Web Applications",
          "CRM",
          "Mobile Apps",
          "ERP Integrations",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "AI can create value across many industries when it is connected to the right workflow, data, and business problem.",
    banner: industry("futuristic-technology-hologram-1"),
    items: [
      {
        title: "Healthcare",
        text: "AI can support patient workflows, appointment management, reporting, document assistance, operational dashboards, and healthcare data insights.",
        image: industry("healthcare"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "AI can help with risk analysis, reporting, fraud detection support, customer insights, forecasting, and financial workflow automation.",
        image: industry("finance"),
        href: "#",
      },
      {
        title: "Retail & Ecommerce",
        text: "AI can improve product recommendations, customer support, inventory insights, pricing support, personalization, and sales reporting.",
        image: industry("retail"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "AI can support quality checks, predictive maintenance, process automation, production reporting, and operational visibility.",
        image: industry("manufacturing-2"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "AI can help with route planning, shipment visibility, demand forecasting, scheduling, and process automation.",
        image: industry("logistics-2"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "AI can support property data analysis, lead handling, document workflows, tenant screening, and customer communication.",
        image: industry("real-estate"),
        href: "#",
      },
      {
        title: "Education",
        text: "AI can improve learning support, student assistance, scheduling, reporting, content organization, and administrative workflows.",
        image: industry("educations"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "AI can support internal knowledge search, document processing, workflow automation, client support, and reporting.",
        image: industry("professional-services"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft For [AI Development]",
    text: "Choosing an AI development company is not only about models or tools. Businesses need a partner that understands software, data, workflows, integrations, and long-term scalability. SSA Soft brings AI expertise together with custom software development, SaaS, enterprise systems, cloud, and digital transformation experience to build solutions that work in real business environments.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "AI Built Into Real Business Systems",
        text: "We don't just build models; we integrate them into your existing core business software.",
      },
      {
        title: "Business-First Approach",
        text: "Every project starts with a ROI-focused business case, not just technical novelty.",
      },
      {
        title: "120+ AI Professionals",
        text: "A deep bench of data scientists, ML engineers, and full-stack developers.",
      },
      {
        title: "Custom Software + AI",
        text: "Leveraging 15+ years of software engineering expertise to build production-grade AI.",
      },
      {
        title: "Modern AI Platforms",
        text: "Utilizing state-of-the-art LLMs, Vector Databases, and Agentic frameworks.",
      },
      {
        title: "100+ Successful Projects",
        text: "Delivering enterprise-scale solutions since 2007 for global market leaders.",
      },
    ],
  },
  cta: {
    title: "Ready to Build AI Into Your Business Workflows?",
    text: "Bring your AI idea, automation challenge, or data problem to SSA Soft. Our team can help you define the right use case, choose the right approach, and build an AI solution that supports real business growth.",
    button: { label: "Discuss Your Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What are AI development services?",
        a: "AI development services include planning, designing, building, integrating, and maintaining AI-powered software solutions such as chatbots, predictive analytics tools, AI agents, automation systems, machine learning models, and intelligent applications.",
      },
      {
        q: "What types of AI solutions can SSA Soft build?",
        a: "SSA Soft can build AI chatbots, generative AI tools, AI agents, predictive analytics systems, NLP solutions, computer vision tools, workflow automation, recommendation engines, and custom AI software.",
      },
      {
        q: "How do I know if my business is ready for AI?",
        a: "Your business may be ready for AI if you have repetitive workflows, large amounts of data, slow reporting, customer support pressure, manual decisions, or software systems that could benefit from automation or intelligence.",
      },
      {
        q: "Can AI integrate with our existing software?",
        a: "Yes. AI solutions can be integrated with existing software, APIs, databases, CRMs, ERPs, dashboards, mobile apps, web applications, and internal business systems.",
      },
      {
        q: "What data is needed for AI development?",
        a: "The data depends on the use case. Some AI solutions need structured business data, customer interactions, documents, images, transaction records, support tickets, or operational data. SSA Soft can help assess data readiness before development.",
      },
      {
        q: "Can SSA Soft build AI chatbots?",
        a: "Yes. SSA Soft can build AI chatbots for customer support, internal knowledge access, lead handling, employee assistance, and workflow-based conversations.",
      },
      {
        q: "How long does AI development take?",
        a: "The timeline depends on the use case, data quality, integrations, complexity, and testing needs. A prototype or MVP can move faster, while enterprise AI systems usually require a phased roadmap.",
      },
      {
        q: "Does SSA Soft support AI solutions after launch?",
        a: "Yes. SSA Soft can support monitoring, improvements, updates, model optimization, bug fixes, and ongoing maintenance after deployment.",
      },
    ],
  },
};

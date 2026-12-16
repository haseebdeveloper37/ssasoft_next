import {
  Cable,
  Cpu,
  DatabaseZap,
  FileText,
  Handshake,
  Lightbulb,
  MessageSquare,
  Package,
  PenLine,
  SlidersHorizontal,
  Sparkles,
  Bot,
  WandSparkles,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const generativeAi: AiPageContent = {
  path: "/services/ai-development/generative-ai/",
  meta: {
    title: "Generative AI Development Services | Beyond Prompts",
    description:
      "Turn GenAI ideas into working software. SSA Soft's generative AI development services connect LLMs to your data, apps and workflows. Discuss your project.",
  },
  hero: {
    title: "Generative AI [Development] Services",
    text: "Build generative AI solutions that help your business create, summarize, search, automate, and respond faster. SSA Soft provides generative AI development services for companies that want practical AI tools connected to their data, users, workflows, and existing software systems.",
    cta: { label: "Talk to an AI Consultant", href: "/contact-us/" },
    cards: [
      { label: "AI Content", icon: PenLine },
      { label: "Generative Models", icon: Cpu },
      { label: "AI Copilots", icon: Bot },
      { label: "Smart Creation", icon: WandSparkles },
    ],
  },
  why: {
    kicker: "- Why Generative AI",
    title: "Why [Generative AI Development] Matters",
    paragraphs: [
      "Generative AI is useful when it solves a real business problem, not when it is added only because AI is trending.",
      "Businesses can use generative AI to speed up document work, improve customer support, summarize large information, generate useful content, assist internal teams, and make knowledge easier to access.",
      "The real value comes when generative AI is connected to your workflows, approved data, software platforms, and business rules. That is where it becomes more than a chatbot. It becomes a working part of your digital operations.",
      "SSA Soft helps businesses move from AI ideas to usable generative AI solutions that support productivity, decision-making, customer experience, and long-term growth.",
    ],
    card: {
      title: "Create Smarter Experiences with Generative AI",
      image: "/images/ai-genai-why-card.webp",
      items: ["Custom LLM Solutions", "AI Content Generation", "RAG-Powered Applications", "AI Copilots & Assistants"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Generative AI] Services We Provide",
    text: "SSA Soft builds generative AI solutions around your business use case, data environment, users, and technology stack.",
    items: [
      {
        title: "Custom Generative AI Development",
        text: "Build tailored generative AI applications for content support, knowledge search, customer interaction, internal tools, document workflows, and business automation.",
        icon: Sparkles,
      },
      {
        title: "LLM Integration Services",
        text: "Integrate large language models into your websites, apps, dashboards, CRMs, ERPs, portals, and internal software systems.",
        icon: Cable,
      },
      {
        title: "Generative AI Chatbots",
        text: "Create AI chatbots that answer questions, support customers, guide users, handle common requests, and escalate complex cases when needed.",
        icon: MessageSquare,
      },
      {
        title: "AI Copilot Development",
        text: "Build copilots for employees, support teams, sales teams, developers, operations, or managers to help them work faster with better context.",
        icon: Handshake,
      },
      {
        title: "RAG-Based AI Solutions",
        text: "Connect generative AI with your approved documents, knowledge bases, policies, FAQs, product data, or business records to improve response accuracy.",
        icon: DatabaseZap,
      },
      {
        title: "Document Intelligence Solutions",
        text: "Use generative AI to summarize, extract, classify, compare, and generate structured outputs from documents, reports, contracts, forms, and records.",
        icon: FileText,
      },
      {
        title: "Generative AI Product Features",
        text: "Add AI-powered features to your SaaS product, mobile app, web platform, ecommerce system, or enterprise software.",
        icon: Package,
      },
      {
        title: "Model Fine-Tuning and Optimization",
        text: "Improve model behavior, tone, accuracy, response quality, and domain relevance based on your business needs and approved data.",
        icon: SlidersHorizontal,
      },
      {
        title: "Generative AI Consulting",
        text: "Get help identifying the right GenAI use case, data requirements, model direction, integration plan, and implementation roadmap.",
        icon: Lightbulb,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Generative AI Development Process",
    text: "Generative AI projects need clear planning because they often work with business data, users, content, and real workflows. SSA Soft follows a practical process to reduce risk and build useful AI systems.",
    center: {
      title: "Our [Generative AI Development] Process",
      text: "Generative AI projects need clear planning because they often work with business data, users, content, and real workflows.",
    },
    // Same 7-point ring as the AI Development page.
    steps: [
      {
        title: "Discover the Use Case",
        text: "We understand your business goals, users, current workflows, data sources, pain points, and where generative AI can create value.",
        icon: icon("workflow.png"),
        size: 40,
        angle: -55,
      },
      {
        title: "Assess Data and System Readiness",
        text: "We review your documents, knowledge sources, software platforms, APIs, data quality, access rules, and integration needs.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Define the GenAI Solution",
        text: "We define the model approach, user flow, output requirements, success metrics, security needs, and human review points.",
        icon: icon("ai-processor.png"),
        size: 40,
        angle: 41,
      },
      {
        title: "Build the Prototype or MVP",
        text: "We create a focused first version to test the use case, validate output quality, and collect feedback before scaling.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 90,
      },
      {
        title: "Develop and Integrate",
        text: "We build the generative AI solution and connect it with your approved data, applications, workflows, dashboards, or business systems.",
        icon: icon("data.png"),
        size: 40,
        angle: 139,
      },
      {
        title: "Test and Improve",
        text: "We test response quality, accuracy, usability, fallback behavior, edge cases, security, and performance.",
        icon: icon("search.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Deploy, Monitor, and Optimize",
        text: "We launch the solution, monitor usage, improve prompts or model behavior, update data sources, and support future improvements.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[Generative AI Technologies] And [Tools]",
    text: "Technology should make the solution reliable, not complicated. SSA Soft helps choose the right stack for the business problem, not only the most popular model. SSA Soft works with modern AI, software, and cloud tools such as:",
    groups: [
      {
        title: "AI Capabilities",
        cols: 6,
        items: [
          "OpenAI",
          "Anthropic",
          "Python",
          "AWS",
          "DigitalOcean",
          "Kubernetes",
          "Google Gemini",
          "LangChain",
          "APIs",
          "Microsoft Azure",
          "Docker",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Generative AI can support different industries when it is connected to the right data, workflows, and users.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Healthcare",
        text: "Patient support, appointment assistance, document summaries, internal knowledge access, reporting, and operational workflows.",
        image: industry("genai-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Report generation, customer assistance, risk summaries, document review, transaction support, and internal knowledge search.",
        image: industry("genai-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail & Ecommerce",
        text: "Product descriptions, customer support, personalized recommendations, order assistance, and product data management.",
        image: industry("genai-retail.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Technical documentation, operational reporting, quality support, maintenance knowledge, and process assistance.",
        image: industry("genai-manufacturing.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Learning assistance, content support, student queries, administrative workflows, scheduling, and knowledge access.",
        image: industry("genai-education.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Lead support, property information search, document assistance, client communication, and workflow automation.",
        image: industry("genai-real-estate.png"),
        href: "#",
      },
      {
        title: "Transportation & Logistics",
        text: "Shipment updates, route information, scheduling support, reporting, and customer communication.",
        image: industry("genai-logistics.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Proposal support, document analysis, client communication, internal search, and knowledge management.",
        image: industry("genai-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft for [Generative AI Development]",
    text: "Choosing a generative AI development company is not only about selecting a model. It is about building a solution that works with your data, users, workflows, and software environment.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "GenAI Built Into Real Software Systems",
        text: "We build generative AI solutions that can work inside your apps, dashboards, portals, CRMs, ERPs, SaaS products, and business platforms.",
      },
      {
        title: "Business-First Implementation",
        text: "We start with the business problem, user need, data source, and desired outcome before choosing the model or architecture.",
      },
      {
        title: "Custom Software + AI Expertise",
        text: "SSA Soft combines generative AI development with custom software, SaaS, web, mobile, cloud, enterprise systems, and integrations.",
      },
      {
        title: "Safer Knowledge and Data Use",
        text: "We help structure generative AI around approved data sources, access rules, human review points, and controlled workflows.",
      },
      {
        title: "Practical AI Delivery",
        text: "Our focus is not an impressive demo. Our focus is a usable AI solution that can be tested, integrated, launched, monitored, and improved.",
      },
      {
        title: "Long-Term Support",
        text: "We support updates, optimization, monitoring, model improvements, workflow changes, and new feature growth after launch.",
      },
    ],
  },
  cta: {
    title: "Ready to Build Generative AI Into Your Business?",
    text: "Bring your content challenge, knowledge problem, customer support need, or automation idea to SSA Soft. We can help you define the right GenAI use case and build a solution that works with your real business systems.",
    button: { label: "Discuss Your GenAI Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What are generative AI development services?",
        a: "Generative AI development services involve planning, building, integrating, and maintaining AI systems that can generate content, summarize information, answer questions, assist users, process documents, and automate knowledge-based workflows.",
      },
      {
        q: "Can generative AI use our company data?",
        a: "Yes. Generative AI can be connected with approved company documents, knowledge bases, FAQs, policies, databases, and internal systems using secure retrieval and integration methods.",
      },
      {
        q: "Can generative AI integrate with existing software?",
        a: "Yes. Generative AI solutions can integrate with websites, mobile apps, SaaS platforms, CRMs, ERPs, dashboards, databases, APIs, and internal business systems.",
      },
      {
        q: "Do we need a custom model for every GenAI project?",
        a: "Not always. Many projects can use existing models with the right prompts, retrieval setup, integrations, and controls. Custom model work or fine-tuning is useful when the use case needs stronger domain adaptation.",
      },
      {
        q: "How long does generative AI development take?",
        a: "The timeline depends on the use case, data readiness, integrations, complexity, testing, and deployment needs. A focused prototype can move faster, while production systems usually need a phased roadmap.",
      },
      {
        q: "How does SSA Soft reduce unreliable AI outputs?",
        a: "We plan GenAI solutions around approved data sources, testing, prompt quality, fallback behavior, human review, access controls, and monitoring after launch.",
      },
      {
        q: "Does SSA Soft provide support after deployment?",
        a: "Yes. SSA Soft can support monitoring, updates, prompt improvements, model optimization, bug fixes, workflow changes, and ongoing feature improvements.",
      },
    ],
  },
};

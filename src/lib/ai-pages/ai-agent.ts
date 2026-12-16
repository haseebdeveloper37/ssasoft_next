import { Bot, DatabaseZap, MessagesSquare, Network, Plug, Scale, Workflow } from "lucide-react";
import { aiDevelopment } from "./ai-development";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (name: string) => `/images/ai-industries/${name}.webp`;

export const aiAgent: AiPageContent = {
  path: "/services/ai-development/ai-agent/",
  meta: {
    title: "AI Agent Development Services | Agents That Act",
    description:
      "Go beyond chatbots with AI agent development services from SSA Soft. Build agents that use business data, connect with tools, and take action. Let's talk.",
  },
  hero: {
    title: "AI Agent Development\nServices For [Smarter Business] Workflows",
    text: "Build AI agents that can understand tasks, use business tools, process information, and support multi-step workflows with defined rules and human oversight. SSA Soft provides AI agent development services for businesses that want to reduce manual effort, improve response speed, and turn routine processes into smarter digital operations.",
    cta: { label: "Discuss Your AI Agent", href: "/contact-us/" },
    cards: [
      { label: "AI Agents", icon: "agents" },
      { label: "Autonomous Decisions", icon: "decisions" },
      { label: "Analytics", icon: "analytics" },
      { label: "Data Flow", icon: "dataflow" },
    ],
  },
  why: {
    kicker: "- Why AI agent",
    title: "When [Your Workflows] Need More Than Basic Automation",
    paragraphs: [
      "Many businesses already use software, dashboards, CRMs, ERPs, spreadsheets, and support tools. The problem is that people still spend hours moving information, checking records, answering repeated questions, preparing reports, and following up on routine tasks.",
      "AI agents help close that gap.",
      "They can assist users, retrieve information, trigger actions, connect systems, and complete workflow steps that normally require manual attention. The goal is not to replace every human decision. The goal is to help teams work faster, with better context and fewer repetitive handoffs.",
    ],
    card: {
      title: "Build Smarter AI Agents for Your Business",
      image: "/images/ai-agent-why-card.webp",
      items: ["Custom AI Agents", "Multi-Agent Systems", "Workflow Automation", "Business System Integration"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[AI Agents] We Can Build",
    text: "SSA Soft builds custom AI agents around your workflows, users, data, and business rules.",
    items: [
      {
        title: "Custom AI Agents",
        text: "Task-focused AI agents built for specific business needs such as support, reporting, document handling, lead follow-up, employee assistance, or operational workflows.",
        icon: Bot,
      },
      {
        title: "RAG-Powered AI Agents",
        text: "AI agents connected to your internal knowledge base, documents, policies, FAQs, product data, or business records so responses stay grounded in approved information.",
        icon: DatabaseZap,
      },
      {
        title: "Workflow Automation Agents",
        text: "Agents that help move work across systems by checking data, preparing updates, sending alerts, creating tasks, and supporting approvals.",
        icon: Workflow,
      },
      {
        title: "Conversational AI Agents",
        text: "Customer-facing or internal agents that understand natural language, answer questions, guide users, and escalate complex cases when human support is needed.",
        icon: MessagesSquare,
      },
      {
        title: "Decision Support Agents",
        text: "Agents that analyze available data, compare options, summarize findings, and support teams with faster, more informed decisions.",
        icon: Scale,
      },
      {
        title: "Multi-Agent Systems",
        text: "Multiple specialized agents working together for more complex workflows where different tasks, tools, or departments need coordination.",
        icon: Network,
      },
      {
        title: "Enterprise Integration Agents",
        text: "Agents that connect with CRMs, ERPs, dashboards, databases, APIs, cloud platforms, and internal business applications.",
        icon: Plug,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our AI Agent Development Process",
    text: "AI agents need careful planning because they may interact with real users, business data, and operational systems. SSA Soft follows a clear process to reduce risk and keep the agent useful from the start.",
    // The live page reuses the parent page's centre text here.
    center: aiDevelopment.process.center,
    steps: [
      {
        title: "Discover the Workflow",
        text: "We understand the business process, user roles, repeated tasks, decision points, tools, data sources, and where an AI agent can create value.",
        icon: icon("workflow-1.svg"),
        size: 40,
      },
      {
        title: "Define the Agent’s Role",
        text: "We decide what the agent should do, what it should not do, when it should ask for human approval, and how success will be measured.",
        icon: icon("app-users-roles.svg"),
        size: 40,
      },
      {
        title: "Design the Agent Architecture",
        text: "We plan the agent logic, knowledge sources, integrations, permissions, prompts, model direction, and user experience.",
        icon: icon("architecture.svg"),
        size: 40,
      },
      {
        title: "Build and Integrate",
        text: "We develop the AI agent and connect it with approved systems, APIs, databases, documents, dashboards, or business applications.",
        icon: icon("puzzle-1.png"),
        size: 40,
      },
      {
        title: "Test for Accuracy and Safety",
        text: "We test the agent’s responses, actions, workflows, edge cases, fallback behavior, and human handoff points before launch.",
        icon: icon("search.png"),
        size: 38,
      },
      {
        title: "Deploy, Monitor, and Improve",
        text: "We launch the agent, monitor performance, review usage, improve accuracy, and update workflows as business needs change.",
        icon: icon("deployment-1.svg"),
        size: 34,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[Technologies] Behind [AI Agent Development]",
    text: "The right technology depends on the use case, data, integrations, and level of autonomy required. SSA Soft works with modern AI, software, and cloud technologies including:",
    groups: [
      {
        title: "AI Capabilities",
        cols: 5,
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
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "AI agents can support many industries when they are connected to the right workflow.",
    banner: industry("futuristic-technology-hologram-1"),
    items: [
      {
        title: "Healthcare",
        text: "Patient support, appointment assistance, document search, operational reporting, and internal workflow support.",
        image: industry("healthcare-2"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Customer assistance, risk support, reporting, document processing, transaction review, and workflow alerts.",
        image: industry("finance-2"),
        href: "#",
      },
      {
        title: "Retail & Ecommerce",
        text: "Product support, order assistance, personalized recommendations, customer service, and inventory-related workflows.",
        image: industry("retail-2"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Production updates, quality reporting, maintenance alerts, documentation support, and operational visibility.",
        image: industry("manufacturing-2"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Lead handling, property data search, tenant support, document workflows, and customer communication.",
        image: industry("real-estate"),
        href: "#",
      },
      {
        title: "Education",
        text: "Student support, internal knowledge access, scheduling, content assistance, and administrative workflows.",
        image: industry("education-2"),
        href: "#",
      },
      {
        title: "Logistics",
        text: "Shipment updates, scheduling support, route information, fleet workflows, and operational alerts.",
        image: industry("logistics-2"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft for [AI Agent Development]",
    text: "Choosing an AI agent development company is not only about building an impressive demo. It is about building an agent that can work inside real business operations.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "AI Built Into Real Business Systems",
        text: "We design AI agents that can connect with your software, dashboards, portals, workflows, APIs, and business platforms.",
      },
      {
        title: "Business-First Agent Planning",
        text: "We start with the business problem, not the model. Every agent is planned around the task, user, data, workflow, and expected outcome.",
      },
      {
        title: "Custom Software + AI Capability",
        text: "SSA Soft combines AI development with custom software, SaaS, cloud, mobile, web, enterprise systems, and integrations.",
      },
      {
        title: "Human Oversight Where It Matters",
        text: "Agents can be designed with approval steps, fallback paths, escalation rules, and human review for sensitive workflows.",
      },
      {
        title: "Scalable Delivery Support",
        text: "Our cross-functional team supports AI, software engineering, cloud, QA, DevOps, UI/UX, consulting, and long-term improvements.",
      },
      {
        title: "Secure and Reliable Agent Architecture",
        text: "We build AI agents with secure access controls, structured permissions, protected data flows, testing, monitoring, and failure handling to support dependable real-world use.",
      },
    ],
  },
  cta: {
    title: "Ready to Build an AI Agent for Your Business?",
    text: "Bring your workflow challenge, support problem, or automation idea to SSA Soft. We can help you define the right use case, design the right agent, and build a solution that works with your business systems.",
    button: { label: "Talk to an AI Consultant", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What are AI agent development services?",
        a: "AI agent development services involve building AI-powered systems that can understand tasks, access approved data, use tools, support users, and complete workflow steps with defined rules and oversight.",
      },
      {
        q: "How is an AI agent different from a chatbot?",
        a: "A chatbot mainly answers questions. An AI agent can go further by retrieving information, using tools, triggering actions, supporting workflows, and completing multi-step tasks.",
      },
      {
        q: "Can AI agents connect with existing software?",
        a: "Yes. AI agents can connect with APIs, databases, CRMs, ERPs, dashboards, documents, cloud platforms, and internal business systems.",
      },
      {
        q: "How long does AI agent development take?",
        a: "The timeline depends on the use case, integrations, data readiness, complexity, and testing needs. A focused MVP can move faster, while multi-agent or enterprise systems usually need a phased roadmap.",
      },
      {
        q: "Does SSA Soft provide support after deployment?",
        a: "Yes. SSA Soft can support monitoring, updates, workflow improvements, model tuning, bug fixes, and ongoing optimization after launch.",
      },
    ],
  },
};

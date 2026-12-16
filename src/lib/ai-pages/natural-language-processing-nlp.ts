import {
  AudioLines,
  BarChart3,
  Code,
  FileSearch,
  Lightbulb,
  MessageSquareText,
  Plug,
  Search,
  SmilePlus,
  Tags,
  Target,
  TextSearch,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const naturalLanguageProcessing: AiPageContent = {
  path: "/services/ai-development/natural-language-processing-nlp/",
  meta: {
    title: "Natural Language Processing Services | Find Meaning | SSA Soft",
    description:
      "Uncover what's hidden in text. SSA Soft's natural language processing services extract key details, classify documents and analyze sentiment. Discuss your idea.",
  },
  hero: {
    title: "Natural [Language\nProcessing (NLP)]\nServices",
    inlineGradient: true,
    text: "Build NLP solutions that help your business understand, classify, search, summarize, and automate language-heavy work. SSA Soft provides natural language processing services for companies that want to turn documents, emails, chats, tickets, reviews, reports, and customer messages into structured insights and faster workflows.",
    cta: { label: "Discuss Your NLP Project", href: "/contact-us/" },
    cards: [
      { label: "Language AI", icon: MessageSquareText },
      { label: "Text Analysis", icon: TextSearch },
      { label: "Sentiment Analysis", icon: SmilePlus },
      { label: "Intelligent Search", icon: Search },
    ],
  },
  why: {
    kicker: "- Why NLP",
    title: "Why [Natural Language Processing] Matters",
    paragraphs: [
      "Most businesses have valuable information hidden inside text. It may be in support tickets, emails, forms, contracts, reports, reviews, call transcripts, or internal documents. The problem is that teams still spend too much time reading, sorting, searching, and extracting information manually.",
      "Natural language processing helps software understand human language. It can detect intent, extract key details, classify messages, summarize documents, analyze sentiment, and route requests to the right place. Instead of treating text as scattered information, NLP turns it into useful business action.",
    ],
    card: {
      title: "Make Business Data Understand Human Language",
      image: "/images/ai-nlp-why-card.webp",
      items: ["Text & Sentiment Analysis", "Language Understanding", "Document Intelligence", "Intelligent Search"],
    },
  },
  solutions: {
    kicker: "- Services We Provide",
    title: "[Natural Language Processing Services] We Provide",
    text: "SSA Soft builds NLP solutions around your data, users, workflows, and existing systems.",
    items: [
      {
        title: "NLP Consulting",
        text: "We help you identify the right NLP use case, review your data, define business goals, and plan the best implementation approach.",
        icon: Lightbulb,
      },
      {
        title: "Custom NLP Software Development",
        text: "We build custom NLP software for text analysis, document automation, ticket classification, knowledge search, sentiment analysis, and workflow support. Your NLP solution can be built as a web platform, mobile app feature, dashboard, API, internal tool, or part of an existing software system.",
        icon: Code,
      },
      {
        title: "Text Classification Systems",
        text: "We build systems that classify emails, tickets, reviews, documents, or messages into useful categories. Examples include refund request, billing issue, delivery complaint, urgent support case, legal document type, or sales inquiry.",
        icon: Tags,
      },
      {
        title: "Sentiment Analysis Solutions",
        text: "We build sentiment analysis tools that help you understand customer mood from reviews, chats, surveys, emails, and social comments.",
        icon: BarChart3,
      },
      {
        title: "Intent Detection",
        text: "We build NLP systems that understand what a user wants from a message. For example, the system can detect whether a customer wants a refund, appointment change, product support, order update, or sales information.",
        icon: Target,
      },
      {
        title: "Named Entity Recognition",
        text: "We build named entity recognition solutions that extract important details from text. This can include names, dates, locations, products, order IDs, amounts, policy numbers, company names, medical terms, or contract clauses.",
        icon: FileSearch,
      },
      {
        title: "Speech-to-Text and Transcript Analysis",
        text: "We can integrate speech-to-text and NLP workflows to analyze calls, meetings, voice notes, and support conversations. This helps teams summarize conversations, detect issues, and extract action items.",
        icon: AudioLines,
      },
      {
        title: "NLP Integration and Maintenance",
        text: "We integrate NLP solutions with CRMs, ERPs, helpdesk systems, web apps, mobile apps, dashboards, databases, and internal tools. We also support improvements, updates, monitoring, and model refinement after launch.",
        icon: Plug,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our NLP Development Process",
    text: "SSA Soft follows a practical process to turn language data into a working NLP solution.",
    center: {
      title: "Our [NLP Development] Process",
      text: "SSA Soft follows a practical process to turn language data into a working NLP solution.",
    },
    // Same 7-point ring as the other AI pages.
    steps: [
      {
        title: "Understand the Text Workflow",
        text: "We review where language data comes from and how your team handles it today. This may include tickets, emails, documents, chats, reviews, transcripts, forms, or internal knowledge.",
        icon: icon("onboarding.png"),
        size: 40,
        angle: -55,
      },
      {
        title: "Define the NLP Use Case",
        text: "We decide what the system should understand, classify, extract, summarize, search, or automate. We also define what should happen when the system is uncertain.",
        icon: icon("use-case-usage.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Review Data Quality",
        text: "We check your text data, document formats, labels, categories, languages, privacy needs, and business rules. If needed, we help plan data preparation or annotation.",
        icon: icon("workflow.png"),
        size: 40,
        angle: 41,
      },
      {
        title: "Choose the Right NLP Approach",
        text: "We select the right method for the use case. This may include pre-trained models, custom NLP models, LLM integration, retrieval systems, classification models, or API-based NLP services.",
        icon: icon("robot-ai.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Build, Develop, and Integrate",
        text: "We create a focused first version to test the use case, output quality, and workflow fit. Then we build the NLP software, dashboard, API, search system, or workflow automation and connect it with your existing tools.",
        icon: icon("puzzle-1.png"),
        size: 38,
        angle: 139,
      },
      {
        title: "Test Accuracy and Edge Cases",
        text: "We test classification, extraction, summaries, search results, user inputs, fallback behavior, privacy rules, and real-world language variations.",
        icon: icon("search.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Deploy, Monitor, and Improve",
        text: "We launch the solution, monitor performance, review feedback, improve accuracy, and update the system as your business language changes.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[NLP Technologies] and [Tools]",
    text: "The right NLP technology depends on your use case, data, language needs, security requirements, and integration goals. SSA Soft can work with modern AI, NLP, software, and cloud technologies such as:",
    groups: [
      {
        title: "AI Capabilities",
        cols: 6,
        items: [
          "Python",
          "OpenAI",
          "Google Gemini",
          "Anthropic",
          "LangChain",
          "spaCy",
          "NLTK",
          "Hugging Face",
          "Microsoft Azure",
          "TensorFlow",
          "PyTorch",
          "Google Natural Language API",
          "AWS Comprehend",
          "Azure AI Language",
          "APIs",
          "AWS",
          "Docker",
          "Kubernetes",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "NLP is useful for any business that works with documents, messages, conversations, feedback, reports, or internal knowledge.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Customer Support",
        text: "Ticket classification, intent detection, sentiment analysis, chatbot understanding, conversation summaries, and request routing.",
        image: industry("chatbot-professional.webp"),
        href: "#",
      },
      {
        title: "Healthcare",
        text: "Patient message classification, appointment request routing, document summarization, healthcare form processing, and internal knowledge search. Clinical decisions should remain with qualified medical professionals. NLP should support workflow, review, and documentation.",
        image: industry("nlp-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance and Fintech",
        text: "Risk note analysis, customer message routing, fraud-related text signals, report summaries, transaction descriptions, and compliance document review.",
        image: industry("finance.webp"),
        href: "#",
      },
      {
        title: "Insurance",
        text: "Claim classification, policy document search, customer interaction analysis, document extraction, and risk summary support.",
        image: industry("nlp-insurance.webp"),
        href: "#",
      },
      {
        title: "Legal",
        text: "Contract analysis, clause extraction, legal document search, compliance monitoring, and case file summarization.",
        image: industry("nlp-legal.png"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Review analysis, product feedback classification, customer support automation, search improvement, and multilingual customer communication.",
        image: industry("nlp-retail.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "Product assistant features, in-app search, feedback analysis, user intent detection, knowledge base automation, and support workflows.",
        image: industry("nlp-saas.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Student query routing, content classification, document search, learning support, feedback analysis, and administrative workflow automation.",
        image: industry("nlp-education.webp"),
        href: "#",
      },
      {
        title: "HR and Recruitment",
        text: "Resume parsing, candidate matching support, employee request routing, policy search, and HR document summarization.",
        image: industry("nlp-hr.webp"),
        href: "#",
      },
      {
        title: "Marketing and Sales",
        text: "Lead intent detection, email classification, call transcript summaries, customer pain point extraction, and campaign feedback analysis.",
        image: industry("nlp-marketing.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft for [NLP Services]",
    text: "Choosing an NLP services company is not only about model development. It is about building a language system that fits your real workflow.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Secure Handling and Long-Term Support",
        text: "We plan privacy, access control, human review, and fallback logic from the start. After launch, SSA Soft supports updates, improvements, and ongoing maintenance as business language changes.",
      },
      {
        title: "Clear Outputs for Business Users",
        text: "We turn NLP results into simple summaries, categories, alerts, extracted details, search answers, or action steps your team can easily understand and use.",
      },
      {
        title: "Integration With Existing Systems",
        text: "We can connect NLP solutions with CRMs, ERPs, helpdesks, databases, knowledge bases, websites, mobile apps, SaaS products, and internal business tools.",
      },
      {
        title: "NLP Built Around Business Problems",
        text: "We start with the issue your team wants to solve: too many tickets, slow document review, scattered knowledge, manual email sorting, or hard-to-read customer feedback.",
      },
      {
        title: "Custom Software + NLP Expertise",
        text: "SSA Soft combines natural language processing and software development to build complete solutions. Your NLP solution can include a model, API, dashboard, web app, mobile feature, internal tool, search system, or workflow integration.",
      },
      {
        title: "Practical NLP Consulting",
        text: "We help you decide whether you need text classification, entity extraction, sentiment analysis, summarization, semantic search, LLM integration, or a custom NLP solution.",
      },
    ],
  },
  cta: {
    title: "Ready to Turn Text Into Business Action?",
    text: "Your documents, emails, tickets, chats, reviews, reports, and transcripts already contain useful information. SSA Soft can help you turn that language data into searchable knowledge, structured insights, automated workflows, and faster decisions.\n\nBring your text-heavy workflow challenge to SSA Soft. We can help you define the right NLP solution and build it around your business systems.",
    button: { label: "Discuss Your NLP Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How is NLP different from Generative AI?",
        a: "NLP focuses on understanding and processing language. Generative AI focuses on creating responses, summaries, content, or outputs. In many business solutions, NLP and generative AI work together.",
      },
      {
        q: "Do we need a lot of text data to start?",
        a: "You need enough relevant data for the use case, but not every project needs a large custom dataset. Some NLP solutions can use pre-trained models, APIs, or LLMs with the right setup and testing.",
      },
      {
        q: "Can NLP handle multiple languages?",
        a: "Yes. NLP can support multilingual workflows depending on the language, model, data quality, and business need.",
      },
      {
        q: "Is NLP secure for sensitive business data?",
        a: "It can be, when implemented properly. SSA Soft can plan access control, encryption, secure integrations, human review, and privacy-aware workflows for sensitive text data.",
      },
      {
        q: "Does SSA Soft support NLP solutions after launch?",
        a: "Yes. SSA Soft can support monitoring, updates, model improvements, new categories, dashboard changes, data source updates, and future feature expansion.",
      },
    ],
  },
};

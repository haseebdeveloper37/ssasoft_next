import {
  Activity,
  BrainCircuit,
  Code,
  Cpu,
  Lightbulb,
  Plug,
  ShieldAlert,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const machineLearningDevelopment: AiPageContent = {
  path: "/services/ai-development/machine-learning-development/",
  meta: {
    title: "Machine Learning Development Services | ML at Work | SSA Soft",
    description:
      "Have data but no ML solution? SSA Soft's machine learning development services train and integrate custom models into your software. Discuss your project.",
  },
  hero: {
    title: "Machine Learning [Development Services]",
    text: "Turn your business data into predictions, recommendations, risk signals, and intelligent software features. SSA Soft provides machine learning development services for businesses that want to use data more effectively, improve decisions, personalize experiences, detect patterns, and add smarter capabilities to web, mobile, SaaS, and enterprise systems.",
    cta: { label: "Build Your ML Solution", href: "/contact-us/" },
    cards: [
      { label: "ML Models", icon: BrainCircuit },
      { label: "Predictive Models", icon: TrendingUp },
      { label: "Recommendations", icon: Sparkles },
      { label: "Model Training", icon: Cpu },
    ],
  },
  why: {
    kicker: "- Why Machine Learning",
    title: "Why [Machine Learning] Matters",
    paragraphs: [
      "Most businesses already collect useful data. It may come from sales, customers, products, operations, inventory, support, payments, or software usage. The value starts when that data helps the business act smarter.",
      "Machine learning helps software learn from patterns in data. It can predict outcomes, classify information, recommend products, detect unusual activity, segment customers, and support faster decisions.",
      "For small businesses, it can improve planning and customer experience. For growing companies, it can add intelligence to existing systems. For enterprises, it can support automation, risk control, personalization, and operational scale.",
    ],
    card: {
      title: "Build Systems That Learn, Predict & Improve",
      image: "/images/ai-ml-why-card.webp",
      items: ["Custom ML Models", "Predictive Modeling", "Recommendation Engines", "Model Training & Deployment"],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Machine Learning Development Services] We Provide",
    text: "SSA Soft builds custom machine learning solutions around your business goals, data, users, and existing systems.",
    items: [
      {
        title: "Machine Learning Consulting",
        text: "We help you identify the right ML use case, review data readiness, define success metrics, and choose the right approach. This is useful when you have data but need clarity on what machine learning can actually improve.",
        icon: Lightbulb,
      },
      {
        title: "Custom Machine Learning Model Development",
        text: "We build custom ML models that learn from your business data and support predictions, classifications, recommendations, risk scoring, or decision support. Each model is designed around a real business problem, not a generic algorithm.",
        icon: BrainCircuit,
      },
      {
        title: "Machine Learning Software Development",
        text: "We build ML-powered software features for web apps, mobile apps, SaaS platforms, dashboards, portals, and enterprise systems. This can include recommendations, smart search, automated tagging, scoring, forecasting, alerts, or intelligent workflows.",
        icon: Code,
      },
      {
        title: "Machine Learning App Development Services",
        text: "We add machine learning features to customer-facing or internal applications. Your app can recommend products, personalize content, classify user inputs, detect unusual activity, or show predictive insights.",
        icon: Smartphone,
      },
      {
        title: "Predictive Model Development",
        text: "We build models that help forecast sales, demand, churn, risk, inventory needs, delivery delays, or operational trends. This helps teams plan earlier and make decisions with more confidence.",
        icon: TrendingUp,
      },
      {
        title: "Recommendation Engine Development",
        text: "We build recommendation systems for ecommerce, SaaS, marketplaces, media platforms, learning platforms, and content-driven products. These systems help users find relevant products, services, content, or next-best actions.",
        icon: Sparkles,
      },
      {
        title: "Anomaly Detection Systems",
        text: "We build ML solutions that detect unusual patterns in transactions, operations, user behavior, equipment data, or system activity. This is useful for fraud detection, risk monitoring, quality control, and operational alerts.",
        icon: ShieldAlert,
      },
      {
        title: "Customer Segmentation Models",
        text: "We build models that group customers based on behavior, value, interests, purchase history, engagement, or risk. This helps marketing, sales, and support teams personalize communication and prioritize the right audiences.",
        icon: Users,
      },
      {
        title: "ML Integration Services",
        text: "We integrate machine learning models into CRMs, ERPs, ecommerce platforms, dashboards, databases, APIs, mobile apps, web apps, and internal business systems. Machine learning becomes valuable when it works inside the tools your team already uses.",
        icon: Plug,
      },
      {
        title: "ML Model Monitoring and Improvement",
        text: "We support model monitoring, retraining, performance review, data updates, error handling, and ongoing improvements after launch. Business patterns change. ML systems should improve with them.",
        icon: Activity,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Machine Learning Development Process",
    text: "SSA Soft follows a practical process to turn business data into a working machine learning solution.",
    center: {
      title: "Our [Machine Learning Development] Process",
      text: "SSA Soft follows a practical process to turn business data into a working machine learning solution.",
    },
    // Same 7-point ring as the other AI pages.
    steps: [
      {
        title: "Understand the Business Problem",
        text: "We start with the decision, process, or experience you want to improve. This may be sales planning, customer retention, product recommendations, fraud detection, forecasting, or workflow automation.",
        icon: icon("problem-solving.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Review Data Readiness",
        text: "We review your available data, sources, quality, structure, volume, labels, privacy needs, and business rules. This helps us decide what is possible and what needs preparation.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Define the ML Use Case",
        text: "We define the model goal, expected output, success metrics, user flow, integration needs, and roadmap. A clear use case keeps the project focused and measurable.",
        icon: icon("use-case-usage.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Prepare and Structure Data",
        text: "We clean, organize, label, transform, and prepare data for model training and testing. Good data improves model quality.",
        icon: icon("architecture.svg"),
        size: 36,
        angle: 90,
      },
      {
        title: "Build and Test the Model",
        text: "We train and test machine learning models, compare performance, validate results, and check how useful the output is for the business.",
        icon: icon("roadmap.png"),
        size: 38,
        angle: 139,
      },
      {
        title: "Integrate With Software",
        text: "We connect the model with your application, dashboard, CRM, ERP, ecommerce platform, database, API, or internal workflow.",
        icon: icon("puzzle-1.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Deploy, Monitor, and Improve",
        text: "We launch the solution, monitor performance, review new data, improve model behavior, and support future updates.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[Machine Learning Capabilities] and [Technologies]",
    text: "The right machine learning setup depends on your data, business systems, security needs, prediction goals, and deployment environment. SSA Soft helps choose the right mix of ML capabilities, tools, platforms, and integrations.",
    groups: [
      {
        title: "Machine Learning Capabilities",
        cols: 4,
        items: [
          "Predictive Modeling",
          "Recommendation Systems",
          "Classification Models",
          "Regression Models",
          "Anomaly Detection",
          "Customer Segmentation",
          "Lead Scoring",
          "Churn Prediction",
          "Forecasting Models",
          "Risk Scoring",
          "Pattern Recognition",
          "Model Monitoring",
        ],
      },
      {
        title: "Tools, Frameworks, and Platforms",
        cols: 2,
        items: [
          "Python",
          "TensorFlow",
          "PyTorch",
          "Scikit-learn",
          "XGBoost",
          "LightGBM",
          "Pandas",
          "NumPy",
          "MLflow",
          "APIs",
          "AWS",
          "Microsoft Azure",
          "Docker",
          "Kubernetes",
        ],
      },
      {
        title: "Integration Targets",
        cols: 2,
        items: [
          "Web Applications",
          "Mobile Applications",
          "SaaS Platforms",
          "CRM Systems",
          "ERP Systems",
          "Ecommerce Platforms",
          "Business Dashboards",
          "Databases",
          "Internal Business Systems",
          "Custom Software Platforms",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Machine learning can support any business that wants to use data for smarter decisions, automation, personalization, or risk detection.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Retail and Ecommerce",
        text: "Product recommendations, customer segmentation, demand forecasting, inventory planning, dynamic product ranking, and churn prediction.",
        image: industry("ml-retail.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Fraud detection, credit risk scoring, transaction monitoring, customer segmentation, churn prediction, and portfolio insights.",
        image: industry("ml-fintech.webp"),
        href: "#",
      },
      {
        title: "Healthcare",
        text: "Appointment demand forecasting, no-show prediction, patient flow analysis, document support, operational reporting, and workflow insights. Clinical decisions should remain with qualified medical professionals. Machine learning should support safe workflows, review, and operational intelligence.",
        image: industry("ml-healthcare.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Predictive maintenance, quality risk detection, production planning, defect pattern analysis, equipment monitoring, and process optimization.",
        image: industry("ml-manufacturing.png"),
        href: "#",
      },
      {
        title: "Logistics and Transportation",
        text: "Delivery delay prediction, route planning support, fleet maintenance, demand forecasting, warehouse optimization, and operational alerts.",
        image: industry("ml-logistics.webp"),
        href: "#",
      },
      {
        title: "SaaS and Technology",
        text: "User behavior analysis, recommendation engines, product insights, anomaly detection, smart dashboards, and in-app personalization.",
        image: industry("ml-saas.png"),
        href: "#",
      },
      {
        title: "Marketing and Sales",
        text: "Lead scoring, customer segmentation, campaign prediction, customer lifetime value, churn signals, and personalization.",
        image: industry("ml-marketing.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Property valuation support, market trend analysis, lead scoring, recommendation systems, and customer behavior insights.",
        image: industry("ml-real-estate.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Learning recommendations, student engagement analysis, performance insights, course matching, and administrative workflow support.",
        image: industry("ml-education.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft for [Machine Learning Development]",
    text: "Choosing a machine learning development company is not only about building a model. It is about building an ML solution that works inside your real business systems.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Long-Term Model Improvement",
        text: "Machine learning systems need real-world feedback. We support monitoring, retraining, updates, new data, performance review, and future feature expansion.",
      },
      {
        title: "Scalable Delivery Support",
        text: "SSA Soft supports planning, design, development, integration, testing, cloud deployment, monitoring, and long-term improvement.",
      },
      {
        title: "Clear Outputs for Business Users",
        text: "We design ML outputs as predictions, scores, recommendations, alerts, dashboards, segments, or workflow actions. Your team should not need to understand model logic to use the results.",
      },
      {
        title: "Business-First ML Development",
        text: "We start with the business decision you want to improve, then choose the right model and implementation path.",
      },
      {
        title: "Custom Software + Machine Learning Expertise",
        text: "SSA Soft combines machine learning development with custom software, SaaS products, web apps, mobile apps, cloud, dashboards, and enterprise integrations.",
      },
      {
        title: "Built for Real System Integration",
        text: "Your ML solution can connect with CRMs, ERPs, ecommerce platforms, dashboards, databases, APIs, mobile apps, web apps, and internal tools.",
      },
    ],
  },
  cta: {
    title: "Ready to Turn Business Data Into Smarter Software?",
    text: "Your data can do more than support reports. It can power recommendations, predictions, risk signals, customer insights, and intelligent software features. SSA Soft can help you plan, build, and integrate a machine learning solution that fits your data, systems, workflows, and business goals.",
    button: { label: "Build Your ML Solution", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How is machine learning different from artificial intelligence?",
        a: "Artificial intelligence is the broader field. Machine learning is one part of AI that focuses on systems learning from data and improving their output based on patterns.",
      },
      {
        q: "Is machine learning the same as predictive analytics?",
        a: "No. Predictive analytics focuses mainly on forecasting future outcomes. Machine learning is broader. It can support prediction, classification, recommendation, segmentation, anomaly detection, and personalization.",
      },
      {
        q: "Can SSA Soft build recommendation engines?",
        a: "Yes. SSA Soft can build recommendation systems for ecommerce, SaaS platforms, marketplaces, media products, learning platforms, and content-driven applications.",
      },
      {
        q: "Can machine learning help small businesses?",
        a: "Yes. Small businesses can start with focused use cases such as sales forecasting, lead scoring, inventory planning, product recommendations, or customer segmentation.",
      },
    ],
  },
};

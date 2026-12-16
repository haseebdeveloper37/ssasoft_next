import {
  BellRing,
  Code2,
  Database,
  LineChart,
  Lightbulb,
  Plug,
  RefreshCw,
  Brain,
  LayoutDashboard,
  ShieldAlert,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const predictiveAnalytics: AiPageContent = {
  path: "/services/ai-development/predictive-analytics/",
  meta: {
    title: "Predictive Analytics Services | Anticipate Change | SSA Soft",
    description:
      "Move beyond historical reports. SSA Soft's predictive analytics services help forecast demand, flag churn risks and improve planning. Explore your use case.",
  },
  hero: {
    title: "Predictive Analytics\nServices for [Smarter Business] Decisions",
    text: "Use your business data to forecast what may happen next. SSA Soft provides predictive analytics services that help businesses predict sales, demand, customer behavior, risk, inventory needs, delivery delays, and operational trends through custom models, dashboards, tool integrations, and decision-ready insights.",
    cta: { label: "Discuss Your Analytics Project", href: "/contact-us/" },
    cards: [
      { label: "Forecasting", icon: LineChart },
      { label: "Risk Analysis", icon: ShieldAlert },
      { label: "Trend Detection", icon: TrendingUp },
      { label: "Predictive Insights", icon: Sparkles },
    ],
  },
  why: {
    kicker: "- Why Predictive Analytics",
    title: "Why [Predictive Analytics] Matters",
    paragraphs: [
      "Most businesses already have useful data in sales reports, CRMs, ERPs, ecommerce platforms, spreadsheets, or customer records. The challenge is knowing what that data is trying to tell you before the problem appears.",
      "Predictive analytics works like weather forecasting for your business. It uses past and current signals to predict future outcomes such as sales demand, customer churn, inventory needs, delivery delays, and risk.",
      "Instead of only seeing what already happened, business owners can prepare earlier, reduce guesswork, and make decisions with more confidence.",
    ],
    card: {
      title: "Turn Business Data into Predictive Insights",
      image: "/images/pa-why-card.webp",
      items: [
        "Demand Forecasting",
        "Customer Behavior Prediction",
        "Risk & Fraud Analysis",
        "Data-Driven Decision Making",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Predictive Analytics Services] We Provide",
    text: "SSA Soft helps businesses move from raw data to useful forecasts, alerts, dashboards, and software integrations.",
    items: [
      {
        title: "Predictive Analytics Consulting",
        text: "We help you identify the right prediction use case, assess your data readiness, define success metrics, and plan a practical roadmap. This is best when you know your business problem but are not sure what data, tools, or model approach you need.",
        icon: Lightbulb,
      },
      {
        title: "Predictive Analytics Software Development",
        text: "We build custom predictive analytics software that fits your business workflows. This can include admin dashboards, forecasting portals, analytics modules, reporting systems, and prediction features inside your existing web, mobile, SaaS, or enterprise software.",
        icon: Code2,
      },
      {
        title: "Predictive Analytics Tool Integration",
        text: "You may not need a full custom platform from day one. SSA Soft can integrate predictive analytics tools, BI platforms, cloud analytics services, CRM data, ERP data, ecommerce data, and business dashboards so your team can see forecasts inside systems they already use.",
        icon: Plug,
      },
      {
        title: "Machine Learning Model Development",
        text: "We design, train, test, and improve machine learning models that predict future outcomes from historical and current data. This can support demand forecasting, churn prediction, lead scoring, fraud risk signals, pricing patterns, inventory planning, and operational forecasting.",
        icon: Brain,
      },
      {
        title: "Forecasting Dashboards and Reports",
        text: "We create dashboards that show predictions in a clear way for business users. Your team can view trends, forecast ranges, risk levels, expected demand, customer segments, alerts, and recommended next actions without needing to understand complex models.",
        icon: LayoutDashboard,
      },
      {
        title: "Predictive Alerts and Automation",
        text: "We build alert systems that notify teams before problems become expensive. Examples include low-stock alerts, churn-risk alerts, fraud-risk alerts, delay-risk alerts, maintenance alerts, and sales forecast warnings.",
        icon: BellRing,
      },
      {
        title: "Data Preparation and Pipeline Development",
        text: "Predictions are only useful when the data is clean and connected. SSA Soft can help collect, clean, structure, and connect data from multiple systems so predictive models have the right foundation.",
        icon: Database,
      },
      {
        title: "Ongoing Model Monitoring and Improvement",
        text: "Business patterns change over time. We help monitor prediction quality, update models, refresh dashboards, review new data, and improve accuracy as your business grows.",
        icon: RefreshCw,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Predictive Analytics Process",
    text: "SSA Soft follows a practical process that turns business questions into working predictive analytics solutions.",
    center: {
      title: "Our [Predictive Analytics] Process",
      text: "SSA Soft follows a practical process that turns business questions into working predictive analytics solutions.",
    },
    // The live ring places "Build the Predictive Model" last, after deployment; it is moved to its logical
    // position between data preparation and validation (keeping its crystal-ball icon).
    steps: [
      {
        title: "Understand the Business Decision",
        text: "We start with the decision you want to improve. For example: reduce stockouts, forecast demand, prevent churn, predict delays, or identify risk earlier.",
        icon: icon("decision-maker.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Review Data Sources",
        text: "We review available data from CRMs, ERPs, ecommerce platforms, databases, spreadsheets, apps, dashboards, sensors, support tools, or third-party sources such as weather or location data.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Prepare and Clean the Data",
        text: "We organize the data, remove inconsistencies, connect sources, handle missing values, and prepare the data for analysis.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Build the Predictive Model",
        text: "We create a model that learns from historical and current data to forecast future outcomes or risk signals.",
        icon: icon("crystal-ball.svg"),
        size: 36,
        angle: 90,
      },
      {
        title: "Validate the Predictions",
        text: "We test the model against real data to check accuracy, reliability, and business usefulness.",
        icon: icon("search.png"),
        size: 34,
        angle: 139,
      },
      {
        title: "Build Dashboards or Integrations",
        text: "We make predictions visible inside dashboards, reports, admin panels, CRMs, ERPs, web apps, mobile apps, or business workflows.",
        icon: icon("dashboard.svg"),
        size: 36,
        angle: 188,
      },
      {
        title: "Deploy, Monitor, and Improve",
        text: "We launch the solution, monitor prediction quality, review new data, improve the model, and adjust the system as business patterns change.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools We Use",
    title: "[Predictive Analytics Technologies] And [Tools]",
    text: "The right technology depends on your data, business systems, security needs, and prediction goals. SSA Soft works with modern AI, data, software, and cloud technologies, including:",
    // The live page shows all 14 items under a single "AI Capabilities" tab.
    groups: [
      {
        title: "AI, Data & Cloud Technologies",
        cols: 4,
        items: [
          "Python",
          "Tableau",
          "Power BI",
          "SQL Databases",
          "Google BigQuery",
          "Azure Synapse Analytics",
          "Snowflake",
          "Amazon Redshift",
          "Databricks",
          "Microsoft Azure",
          "AWS",
          "DigitalOcean",
          "Docker",
          "Kubernetes",
        ],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Predictive analytics can support any business that makes repeated decisions from data.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Retail & Ecommerce",
        text: "Sales forecasting, demand prediction, inventory planning, customer churn, product recommendations, pricing signals, and promotion performance.",
        image: industry("api-retail.webp"),
        href: "#",
      },
      {
        title: "Logistics & Transportation",
        text: "Delivery delay prediction, route risk forecasting, shipment planning, fleet maintenance, demand forecasting, and operational alerts.",
        image: industry("rn-logistics.webp"),
        href: "#",
      },
      {
        title: "Healthcare",
        text: "Appointment demand forecasting, no-show prediction, patient flow analysis, resource planning, reporting, and operational trend prediction.",
        image: industry("spd-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance & Fintech",
        text: "Risk scoring, fraud detection support, loan default prediction, customer behavior forecasting, financial planning, and transaction monitoring.",
        image: industry("cna-fintech.webp"),
        href: "#",
      },
      {
        title: "Manufacturing",
        text: "Predictive maintenance, production forecasting, quality risk detection, downtime prediction, spare parts planning, and capacity forecasting.",
        image: industry("pa-manufacturing.png"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Lead scoring, property demand prediction, customer behavior analysis, pricing signals, document workflows, and market trend insights.",
        image: industry("pa-real-estate.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Enrollment forecasting, student engagement prediction, resource planning, content recommendations, and administrative reporting.",
        image: industry("consulting-education.webp"),
        href: "#",
      },
      {
        title: "Food and Restaurant Businesses",
        text: "Order demand prediction, weather-based demand signals, staffing forecasts, inventory planning, and peak-hour prediction.",
        image: industry("pa-food.webp"),
        href: "#",
      },
      {
        title: "Energy and Utilities",
        text: "Consumption forecasting, outage risk signals, equipment monitoring, load prediction, and maintenance planning.",
        image: industry("pa-energy.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we work",
    title: "Why Choose SSA Soft for [Predictive Analytics Services?]",
    text: "Choosing a predictive analytics services company is not only about who can build a model. It is about who can turn predictions into useful business systems.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Business-First Analytics",
        text: "We start with the decision you want to improve, not the algorithm. Every solution is built around a real business outcome.",
      },
      {
        title: "Custom Software + Data Expertise",
        text: "SSA Soft combines predictive analytics with custom software, dashboards, web apps, mobile apps, SaaS products, cloud, APIs, and enterprise integrations.",
      },
      {
        title: "Ongoing Support",
        text: "Predictions need to stay useful as your business changes. SSA Soft supports monitoring, updates, improvements, and future expansion.",
      },
      {
        title: "Clear Dashboards for Business Users",
        text: "Your team should not need a data science background to understand the forecast. We build dashboards and reports that make predictions easy to use.",
      },
      {
        title: "Tool Integration and Custom Development",
        text: "We can integrate existing analytics tools or build a custom predictive system from scratch, depending on your data, budget, and business need.",
      },
      {
        title: "Secure and Scalable Delivery",
        text: "We plan data access, user roles, system security, cloud readiness, and long-term maintainability from the start.",
      },
    ],
  },
  cta: {
    title: "Ready to Predict What Comes Next for Your Business?",
    text: "Your data can do more than show what already happened. It can help you prepare for what may happen next.\n\nBring your sales, customer, inventory, delivery, finance, or operations challenge to SSA Soft. We can help you define the right predictive analytics use case, connect the right data, and build a solution your team can use with confidence.",
    button: { label: "Discuss Your Analytics Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What are predictive analytics services?",
        a: "Predictive analytics services help businesses use historical and current data to forecast future outcomes such as sales, demand, customer behavior, risk, inventory needs, delivery delays, and operational trends.",
      },
      {
        q: "How does predictive analytics work?",
        a: "Predictive analytics works by collecting business data, finding patterns, building prediction models, and turning those predictions into dashboards, alerts, reports, or software features.",
      },
      {
        q: "What is an example of predictive analytics?",
        a: "A simple example is weather forecasting. Weather systems use past and current signals to predict rain or heat. In business, predictive analytics can use sales, customer, inventory, weather, traffic, or operational data to predict demand, churn, delays, or risk.",
      },
      {
        q: "How is predictive analytics different from normal reporting?",
        a: "Normal reporting tells you what already happened. Predictive analytics helps estimate what is likely to happen next, so your team can plan earlier.",
      },
      {
        q: "Can predictive analytics integrate with our existing software?",
        a: "Yes. Predictive analytics can integrate with CRMs, ERPs, ecommerce platforms, dashboards, databases, web apps, mobile apps, SaaS products, and internal business systems.",
      },
      {
        q: "Do we need a lot of data to start?",
        a: "You need enough relevant data to find useful patterns, but you do not always need a perfect data setup. SSA Soft can help review available data, identify gaps, and plan the right starting point.",
      },
      {
        q: "Can predictive analytics use external data like weather?",
        a: "Yes. External data such as weather, location, market trends, traffic, or seasonal signals can improve predictions when they are relevant to the business use case.",
      },
      {
        q: "What predictive analytics solutions can SSA Soft build?",
        a: "SSA Soft can build sales forecasting systems, demand forecasting dashboards, churn prediction models, lead scoring systems, inventory forecasting tools, delivery delay prediction systems, fraud risk alerts, and predictive maintenance solutions.",
      },
      {
        q: "Is predictive analytics only for large companies?",
        a: "No. Any business with repeated decisions and useful data can benefit. Smaller businesses can start with one focused use case, such as sales forecasting, inventory planning, or lead scoring.",
      },
      {
        q: "How long does a predictive analytics project take?",
        a: "The timeline depends on data quality, use case complexity, integrations, model requirements, and dashboard needs. A focused pilot can start faster, while larger systems need a phased roadmap.",
      },
      {
        q: "Does SSA Soft support the solution after launch?",
        a: "Yes. SSA Soft can support monitoring, model updates, dashboard improvements, new data connections, system maintenance, and future feature expansion.",
      },
    ],
  },
};

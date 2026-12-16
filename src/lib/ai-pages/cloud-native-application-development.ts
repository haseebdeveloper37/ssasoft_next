import {
  Boxes,
  Cloud,
  Code2,
  Container,
  Lightbulb,
  RefreshCw,
  ServerCog,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const cloudNativeApplicationDevelopment: AiPageContent = {
  path: "/services/custom-software-development/cloud-native-application-development/",
  meta: {
    title: "Cloud-Native Application Development Services | Scale Up",
    description:
      "Planning for more users and frequent releases? SSA Soft's cloud-native application development services use microservices and containers. Discuss your app.",
  },
  hero: {
    title: "Cloud-Native Application [Development Services]",
    text: "Your application should stay fast, available, and easy to improve as users, data, and workloads grow. SSA Soft provides Cloud-Native Application Development Services for startups, SaaS companies, SMBs, and enterprises that need scalable architecture, secure integrations, automated delivery, and clear production visibility. From cloud planning to deployment and ongoing support, every solution is shaped around real business demands, so your team can release confidently, operate reliably, and expand without unnecessary complexity.",
    cta: { label: "Talk to a Cloud Architect", href: "/contact-us/" },
    cards: [
      { label: "Cloud", icon: Cloud },
      { label: "Microservices", icon: Boxes },
      { label: "Scalability", icon: TrendingUp },
      { label: "Security", icon: ShieldCheck },
    ],
  },
  why: {
    kicker: "- Why Cloud-Native Application",
    title: "[Build for Change,] Not Just for the Cloud",
    paragraphs: [
      "Running an application on cloud infrastructure does not automatically make it cloud-native. The real value comes from designing software that can scale when demand changes, recover when components fail, release updates safely, and provide clear visibility into production performance.",
      "Cloud-native application development uses the right combination of managed services, APIs, automation, containers, serverless functions, and modular architecture. The objective is not to use every cloud technology. It is to remove operational limits while keeping the application secure, maintainable, and practical to run.",
    ],
    card: {
      title: "Build Scalable Apps for the Cloud",
      image: "/images/cna-why-card.webp",
      items: [
        "Cloud-Native Architecture",
        "Microservices Development",
        "Containerized Applications",
        "Scalable Cloud Solutions",
      ],
    },
  },
  solutions: {
    kicker: "- Services we provide",
    title: "[Cloud-Native Development Services Built] Around Real Requirements",
    text: "Our cloud-native development services cover architecture, engineering, infrastructure, deployment, and production operations. Each service is selected according to the application's users, traffic, security needs, integrations, availability targets, and long-term product roadmap.",
    items: [
      {
        title: "Cloud-Native Consulting and Architecture",
        text: "Define the right cloud platform, application architecture, managed services, security model, data strategy, and scalability plan for your product.",
        icon: Lightbulb,
      },
      {
        title: "Custom Cloud-Native Application Development",
        text: "Develop secure and scalable web, mobile, SaaS, and enterprise applications designed specifically for modern cloud environments.",
        icon: Code2,
      },
      {
        title: "Cloud-Native Re-Architecture and Modernization",
        text: "Refactor monolithic or legacy applications using modular architecture, managed cloud services, containers, and APIs where they provide practical value.",
        icon: RefreshCw,
      },
      {
        title: "Serverless and Event-Driven Application Development",
        text: "Create cloud applications, APIs, automated workflows, and background processes that respond efficiently to user actions and business events.",
        icon: Zap,
      },
      {
        title: "Containerization and Kubernetes Engineering",
        text: "Package and manage application workloads with Docker and Kubernetes for consistent deployment, controlled scaling, resilience, and operational flexibility.",
        icon: Container,
      },
      {
        title: "Cloud Infrastructure Automation and Resilience",
        text: "Implement infrastructure as code, CI/CD pipelines, monitoring, backups, high availability, and disaster recovery for dependable cloud operations.",
        icon: ServerCog,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Our Cloud-Native Application Development Process",
    text: "A practical cloud-native development process connects business requirements with architecture, software engineering, infrastructure, security, and production operations.",
    center: {
      title: "Our [Cloud-Native\nApplication Development] Process",
      text: "A practical cloud-native development process connects business requirements with architecture, software engineering, infrastructure, security, and production operations.",
    },
    // Same 7-point ring as the AI pages.
    steps: [
      {
        title: "Product and Workload Discovery",
        text: "Target users, business workflows, application features, traffic patterns, integrations, data, availability needs, and growth plans establish the project requirements.",
        icon: icon("workflow-1.svg"),
        size: 38,
        angle: -55,
      },
      {
        title: "Cloud Readiness and Architecture Planning",
        text: "The application is evaluated for modular development, microservices, serverless computing, containers, managed services, or a suitable combination.",
        icon: icon("solution-1.svg"),
        size: 38,
        angle: -8,
      },
      {
        title: "Platform and Technology Selection",
        text: "AWS, Microsoft Azure, Google Cloud, DigitalOcean, databases, development frameworks, and infrastructure tools are selected around the actual workload.",
        icon: icon("interconnectivity-1.svg"),
        size: 38,
        angle: 41,
      },
      {
        title: "Application and Infrastructure Development",
        text: "Front-end features, backend services, APIs, databases, cloud resources, security controls, and integrations are developed through focused delivery cycles.",
        icon: icon("ai-solutions-1.svg"),
        size: 38,
        angle: 90,
      },
      {
        title: "Automation and Quality Engineering",
        text: "CI/CD pipelines, automated tests, code checks, infrastructure validation, security scanning, and release controls prepare each change for dependable delivery.",
        icon: icon("approval-1.svg"),
        size: 36,
        angle: 139,
      },
      {
        title: "Cloud Deployment and Production Validation",
        text: "The application is deployed through containers, serverless services, managed platforms, or other appropriate infrastructure and tested under realistic conditions.",
        icon: icon("mvp-1.svg"),
        size: 29,
        angle: 188,
      },
      {
        title: "Monitoring, Scaling, and Improvement",
        text: "Availability, response time, error rates, cloud usage, system dependencies, and user behavior guide performance improvements and future product development.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Technologies",
    title: "[Cloud-Native] Technologies and Tools",
    text: "SSA Soft selects technologies according to the application architecture and operating needs. A simpler managed service may create more value than a complex platform that requires unnecessary maintenance.",
    // Five rows of two half-width cards; groups are paired so each row has similar heights.
    groups: [
      {
        title: "Cloud Platforms",
        cols: 2,
        items: ["AWS", "Microsoft Azure", "Google Cloud", "DigitalOcean"],
      },
      {
        title: "Containers and Orchestration",
        cols: 2,
        items: [
          "Docker",
          "Kubernetes",
          "Amazon ECS",
          "Amazon EKS",
          "Azure Kubernetes Service",
          "Google Kubernetes Engine",
          "AWS Fargate",
        ],
      },
      {
        title: "Front-End Development",
        cols: 2,
        items: [
          "React",
          "Next.js",
          "Angular",
          "Vue.js",
          "JavaScript",
          "Kotlin",
          "TypeScript",
          "Flutter",
          "React Native",
          "Swift",
        ],
      },
      {
        title: "Back-End Development",
        cols: 2,
        items: [
          "Node.js",
          "NestJS",
          "Python",
          "Django",
          "PHP",
          "Go",
          "Flask",
          ".NET",
          "Java",
          "Ruby on Rails",
          "Laravel",
        ],
      },
      {
        title: "Serverless and Managed Computing",
        cols: 2,
        items: [
          "AWS Lambda",
          "Azure Functions",
          "Google Cloud Functions",
          "Google Cloud Run",
          "Managed Application Platforms",
          "AWS Step Functions",
        ],
      },
      {
        title: "Messaging and Event Processing",
        cols: 2,
        items: [
          "Apache Kafka",
          "RabbitMQ",
          "Amazon SQS",
          "Amazon SNS",
          "EventBridge",
          "Azure Service Bus",
          "Google Pub/Sub",
        ],
      },
      {
        title: "Databases and Storage",
        cols: 2,
        items: [
          "PostgreSQL",
          "MySQL",
          "Microsoft SQL Server",
          "MongoDB",
          "Cloud SQL",
          "Object Storage",
          "Redis",
          "Amazon RDS",
          "DynamoDB",
          "Cosmos DB",
          "Firestore",
        ],
      },
      {
        title: "Monitoring and Observability",
        cols: 2,
        items: [
          "OpenTelemetry",
          "Prometheus",
          "Grafana",
          "Datadog",
          "Amazon CloudWatch",
          "Google Cloud Monitoring",
          "New Relic",
        ],
      },
      {
        title: "Infrastructure as Code",
        cols: 2,
        items: ["Terraform", "AWS CloudFormation", "AWS CDK", "Azure Bicep", "Pulumi"],
      },
      {
        title: "CI/CD and DevOps",
        cols: 2,
        items: ["GitHub Actions", "GitLab CI/CD", "Jenkins", "AWS CodePipeline", "Argo CD", "Azure DevOps"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Cloud-Native Application Development] Across Industries",
    // The live intro is an internal editor note ("SSA Soft keeps a consistent industry structure across
    // its service pages…"); this keeps its meaning in customer-facing words.
    text: "Each use case below adapts cloud-native development to the systems, users, and workflows of a specific sector.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "SaaS and Technology",
        text: "Build multi-tenant platforms with subscriptions, user roles, product analytics, integrations, automated releases, and scalable cloud infrastructure.",
        image: industry("cna-saas.png"),
        href: "#",
      },
      {
        title: "Healthcare",
        text: "Develop cloud applications for patient workflows, provider platforms, scheduling, reporting, documents, communication, and healthcare operations.",
        image: industry("cna-healthcare.webp"),
        href: "#",
      },
      {
        title: "Finance and Fintech",
        text: "Create secure cloud platforms for onboarding, payments, transaction workflows, reconciliation, reporting, approvals, and financial services.",
        image: industry("cna-fintech.webp"),
        href: "#",
      },
      {
        title: "Retail and Ecommerce",
        text: "Support changing traffic, inventory, orders, payments, product data, loyalty programs, marketplaces, and customer experiences.",
        image: industry("cna-retail.webp"),
        href: "#",
      },
      {
        title: "Logistics and Transportation",
        text: "Develop cloud-native systems for tracking, dispatch, route planning, fleets, warehouses, carriers, deliveries, and operational reporting.",
        image: industry("cna-logistics.webp"),
        href: "#",
      },
      {
        title: "Real Estate",
        text: "Build cloud platforms for properties, listings, tenants, documents, payments, maintenance workflows, and lead management.",
        image: industry("cna-real-estate.png"),
        href: "#",
      },
      {
        title: "Education",
        text: "Create learning platforms, student applications, assessment systems, scheduling tools, content services, and administration portals.",
        image: industry("ml-education.webp"),
        href: "#",
      },
      {
        title: "Professional Services",
        text: "Develop cloud applications for client onboarding, project delivery, collaboration, documents, billing, reporting, and digital service management.",
        image: industry("cna-professional.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Businesses Choose SSA Soft for [Cloud-Native Application Development?]",
    text: "SSA Soft combines software engineering, cloud architecture, DevOps automation, integration experience, and production support to build applications that remain practical throughout their lifecycle.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Trusted Technology Partner",
        text: "SSA Soft is a USA-headquartered software development company established in 2007, supported by 120+ technology professionals and more than 100 project deployments.",
      },
      {
        title: "Integration-Ready Engineering",
        text: "Cloud-native applications can connect securely with APIs, CRMs, ERPs, payment platforms, analytics tools, databases, and existing business software.",
      },
      {
        title: "Visibility After Deployment",
        text: "Monitoring, logging, tracing, alerts, and production metrics provide clear insight into application performance and system behavior.",
      },
      {
        title: "Business-Aligned Cloud Architecture",
        text: "Every architecture decision reflects your users, workloads, security needs, release goals, and operating environment—without adding unnecessary technical complexity.",
      },
      {
        title: "Security and Reliability by Design",
        text: "Identity, permissions, data protection, backups, recovery, fault handling, and deployment controls are planned from the beginning.",
      },
      {
        title: "Automation From Code to Cloud",
        text: "Automated testing, infrastructure provisioning, CI/CD pipelines, and release controls improve consistency and reduce manual deployment risks.",
      },
    ],
  },
  cta: {
    title: "Give Your Application Room to Grow",
    text: "Growing users, heavier workloads, and frequent releases demand more than basic cloud hosting. SSA Soft helps you design and develop a secure cloud-native application that scales smoothly, stays reliable, and remains easier to operate. Speak with our team to define the right architecture and move forward with a clear development plan.",
    button: { label: "Talk to a Cloud Expert", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What is the difference between cloud-hosted and cloud-native software?",
        a: "Cloud-hosted software runs on cloud infrastructure. Cloud-native software is designed to use cloud capabilities such as managed services, automated scaling, resilient architecture, and continuous delivery.",
      },
      {
        q: "Does every cloud-native application need microservices?",
        a: "No. A modular application may be more suitable for smaller teams or stable workloads. Microservices are useful when independent deployment and scaling justify their added complexity.",
      },
      {
        q: "Can an existing application become cloud-native?",
        a: "Yes. Selected components can be refactored, containerized, moved to managed services, connected through APIs, or replaced gradually through a phased modernization plan.",
      },
      {
        q: "Which cloud platform is best for application development?",
        a: "The right platform depends on existing systems, required services, team expertise, security needs, operating regions, workload patterns, and long-term cost.",
      },
      {
        q: "How can cloud costs be controlled after launch?",
        a: "Cost controls may include resource monitoring, autoscaling limits, budget alerts, managed-service selection, storage policies, workload scheduling, and regular usage reviews.",
      },
    ],
  },
};

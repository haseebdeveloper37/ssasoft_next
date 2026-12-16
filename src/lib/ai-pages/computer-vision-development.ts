import {
  Brain,
  Code,
  Crosshair,
  FileScan,
  Gauge,
  Images,
  Lightbulb,
  Plug,
  ScanEye,
  ScanSearch,
  SearchCheck,
  Video,
} from "lucide-react";
import type { AiPageContent } from "./types";

const icon = (name: string) => `/images/ai-process/${name}`;
const industry = (file: string) => `/images/ai-industries/${file}`;

export const computerVisionDevelopment: AiPageContent = {
  path: "/services/ai-development/computer-vision-development/",
  meta: {
    title: "Computer Vision Development Services | AI That Sees",
    description:
      "Turn visual data into decisions. SSA Soft's computer vision development services help detect objects, classify images and analyze video. Share your idea.",
  },
  hero: {
    title: "Computer Vision\n[Development Services]",
    text: "Build computer vision solutions that help your business analyze images, videos, documents, and camera feeds with AI. SSA Soft provides computer vision development services for companies that want to automate visual inspection, detect issues faster, extract data, monitor activity, and turn visual information into useful business action.",
    cta: { label: "Let’s talk", href: "/contact-us/" },
    cards: [
      { label: "Image Recognition", icon: Images },
      { label: "Object Detection", icon: ScanSearch },
      { label: "Video Analytics", icon: Video },
      { label: "Visual Inspection", icon: ScanEye },
    ],
  },
  why: {
    kicker: "- Why Computer Vision Development",
    title: "Why [Computer Vision] Matters",
    paragraphs: [
      "Many businesses still depend on people to check images, videos, documents, products, shelves, packages, sites, or camera feeds manually. That slows teams down.",
      "Computer vision helps software see and understand visual information. It can detect objects, identify defects, read text, count items, monitor movement, and alert teams when something needs attention. It is useful when visual review is repetitive, high-volume, or accuracy-sensitive. AI-powered visual systems to work faster, reduce errors, and respond earlier.",
    ],
    card: {
      title: "Turn Visual Data into Intelligent Insights",
      image: "/images/ai-cv-why-card.webp",
      items: ["Image & Video Analysis", "Object Detection", "Facial Recognition", "Automated Visual Inspection"],
    },
  },
  solutions: {
    kicker: "- Our Services",
    title: "[Computer Vision Services] We Provide",
    text: "SSA Soft builds custom computer vision software around your business process, visual data, and existing systems.",
    items: [
      {
        title: "Computer Vision Consulting",
        text: "Not every problem needs computer vision. We help you identify the right use case, check data readiness, review camera or image quality, and plan a practical solution.",
        icon: Lightbulb,
      },
      {
        title: "Computer Vision Software Development",
        text: "We build custom computer vision software for image analysis, video analytics, object detection, visual inspection, OCR, and automated monitoring. Your solution can be built as a web platform, mobile app, admin dashboard, API, or internal business system.",
        icon: Code,
      },
      {
        title: "Computer Vision Model Development",
        text: "We design, train, test, and improve models that can detect, classify, track, segment, or extract information from visual data. This can support defect detection, document processing, product recognition, safety monitoring, inventory counting, or damage detection.",
        icon: Brain,
      },
      {
        title: "Computer Vision System Integration",
        text: "Computer vision becomes useful when it works inside your real operations. SSA Soft can integrate computer vision models with cameras, web apps, mobile apps, CRMs, ERPs, dashboards, databases, cloud platforms, IoT devices, and internal software.",
        icon: Plug,
      },
      {
        title: "Image and Video Analytics",
        text: "We build systems that analyze images or video streams to detect patterns, events, movement, objects, people, products, vehicles, or safety issues. This helps teams monitor operations without watching every frame manually.",
        icon: Video,
      },
      {
        title: "OCR and Document Image Processing",
        text: "We build OCR solutions that extract text and structured data from invoices, forms, receipts, labels, IDs, scanned documents, and handwritten records. This helps reduce manual data entry and speed up document workflows.",
        icon: FileScan,
      },
      {
        title: "Object Detection and Tracking",
        text: "We build object detection systems that can identify and track products, packages, vehicles, tools, equipment, people, or assets in images and videos. This is useful for warehouses, logistics, retail, manufacturing, construction, and security workflows.",
        icon: Crosshair,
      },
      {
        title: "Visual Inspection Systems",
        text: "We build visual inspection systems for quality control, defect detection, label checks, packaging validation, missing part detection, and production monitoring. This helps businesses catch issues earlier and improve consistency.",
        icon: SearchCheck,
      },
      {
        title: "Computer Vision Model Optimization",
        text: "If you already have a model, we can help improve speed, accuracy, deployment performance, and reliability. This can include fine-tuning, dataset improvement, model compression, edge deployment, and workflow testing.",
        icon: Gauge,
      },
    ],
  },
  process: {
    kicker: "- Our Process",
    title: "Computer Vision Development Process",
    text: "Computer vision projects need more than a model. They need the right data, testing, integration, and business workflow.",
    center: {
      title: "Our [Computer Vision Development] Process",
      text: "Computer vision projects need more than a model. They need the right data, testing, integration, and business workflow.",
    },
    // Same 7-point ring as the AI Development page.
    steps: [
      {
        title: "Understand the Visual Workflow",
        text: "We study what your team currently checks, captures, reviews, or monitors. This can include product images, camera feeds, scanned documents, videos, site photos, or inspection records.",
        icon: icon("workflow-1.svg"),
        size: 40,
        angle: -55,
      },
      {
        title: "Define the Use Case",
        text: "We define what the computer vision system should detect, classify, count, read, track, or alert. We also define what should happen when the system is uncertain.",
        icon: icon("use-case-usage.svg"),
        size: 40,
        angle: -8,
      },
      {
        title: "Review Data and Image Quality",
        text: "We review available images, videos, camera angles, lighting, labels, document formats, and data quality. If needed, we help plan data collection and annotation.",
        icon: icon("resolution.png"),
        size: 40,
        angle: 41,
      },
      {
        title: "Build the Model or Prototype",
        text: "We create a focused prototype or model to test whether the use case works with your visual data. This helps reduce risk before full development.",
        icon: icon("idea-1.png"),
        size: 38,
        angle: 90,
      },
      {
        title: "Develop the Software System",
        text: "We build the dashboard, application, API, admin panel, alert system, or integration layer around the computer vision model.",
        icon: icon("data.png"),
        size: 40,
        angle: 139,
      },
      {
        title: "Test Accuracy and Edge Cases",
        text: "We test the system with real samples, difficult cases, low-quality images, different environments, and business rules.",
        icon: icon("search.png"),
        size: 38,
        angle: 188,
      },
      {
        title: "Integrate, Deploy, and Improve",
        text: "We connect the solution with your existing software, cameras, cloud, database, workflow, or business dashboard. After launch, we support model updates, data improvements, performance monitoring, and workflow changes.",
        icon: icon("deployment-1.svg"),
        size: 34,
        angle: 235,
      },
    ],
  },
  tools: {
    kicker: "- Tools we Use",
    title: "[Computer Vision Technologies] And [Tools]",
    text: "The right technology depends on your use case, data quality, speed needs, deployment environment, and integration requirements. SSA Soft can work with modern AI, software, and cloud technologies such as:",
    groups: [
      {
        title: "AI Capabilities",
        cols: 5,
        items: ["Python", "TensorFlow", "APIs", "Microsoft Azure", "Kubernetes", "OpenCV", "PyTorch", "AWS", "Docker"],
      },
    ],
  },
  industries: {
    kicker: "- Industries",
    title: "[Industries] We Support",
    text: "Computer vision can support any business that works with images, videos, documents, cameras, products, spaces, assets, or visual checks.",
    banner: industry("futuristic-technology-hologram-1.webp"),
    items: [
      {
        title: "Manufacturing",
        text: "Defect detection, product inspection, label validation, missing part detection, production monitoring, and safety checks.",
        image: industry("cv-manufacturing.png"),
        href: "#",
      },
      {
        title: "Retail & Ecommerce",
        text: "Product recognition, visual search, shelf monitoring, product tagging, image quality checks, and customer experience improvement.",
        image: industry("cv-retail.webp"),
        href: "#",
      },
      {
        title: "Logistics and Warehousing",
        text: "Package detection, inventory counting, label scanning, damage detection, shipment tracking, and warehouse movement monitoring.",
        image: industry("logistics-2.webp"),
        href: "#",
      },
      {
        title: "Healthcare",
        text: "Medical image support, scanned document processing, patient movement monitoring, lab image review, and workflow assistance.",
        image: industry("cv-healthcare.webp"),
        href: "#",
      },
      {
        title: "Construction and Real Estate",
        text: "Site monitoring, progress tracking, safety compliance, equipment detection, property image analysis, and damage review.",
        image: industry("real-estate.webp"),
        href: "#",
      },
      {
        title: "Transportation",
        text: "Vehicle detection, license plate recognition, traffic monitoring, parking systems, route safety, and fleet visibility.",
        image: industry("cv-transportation.webp"),
        href: "#",
      },
      {
        title: "Agriculture and Food",
        text: "Crop health detection, food quality inspection, livestock monitoring, disease detection, and produce grading.",
        image: industry("cv-agriculture.png"),
        href: "#",
      },
      {
        title: "Insurance",
        text: "Vehicle damage detection, property damage review, claim image processing, and visual risk assessment.",
        image: industry("cv-insurance.webp"),
        href: "#",
      },
      {
        title: "Security and Facilities",
        text: "Camera analytics, access monitoring, people counting, restricted area detection, and event alerts. Privacy, consent, and compliance should always be considered for sensitive visual monitoring or identity-based use cases.",
        image: industry("cv-security.webp"),
        href: "#",
      },
    ],
  },
  whyChoose: {
    kicker: "- How we will help you",
    title: "Why Choose SSA Soft as Your\n[Computer Vision Development Company]",
    text: "Choosing a computer vision development company is not only about hiring computer vision developers. It is about building a solution that works inside your real business environment.",
    image: "/images/ai-why-choose.webp",
    reasons: [
      {
        title: "Long-Term Support",
        text: "Computer vision systems improve with better data and real-world feedback. SSA Soft can support monitoring, model updates, new data, system maintenance, and future feature expansion.",
      },
      {
        title: "Safer and More Controlled Implementation",
        text: "For sensitive use cases, we plan user access, data security, human review, privacy, consent, and fallback logic from the start.",
      },
      {
        title: "Clear Outputs for Business Users",
        text: "Your team should not need to understand model logic to use the system. We design outputs as alerts, labels, dashboards, reports, scores, approvals, or workflow actions.",
      },
      {
        title: "Visual AI Built Around Business Problems",
        text: "We start with the business issue: missed defects, slow inspections, document entry, safety risk, inventory gaps, or too many images to review manually.",
      },
      {
        title: "Custom Software + Computer Vision Expertise",
        text: "SSA Soft combines computer vision and software development to build complete solutions, not isolated models. Your solution can include a model, dashboard, API, web app, mobile app, cloud setup, alerts, and workflow integration.",
      },
      {
        title: "Practical Consulting Before Development",
        text: "We help you understand whether computer vision is the right approach, what data is needed, and how the solution should fit your operations.",
      },
    ],
  },
  cta: {
    title: "Ready to Turn Visual Data Into Business Action?",
    text: "Your images, videos, documents, and camera feeds can do more than sit in storage.\n\nThey can help your team detect issues, reduce manual work, improve quality, monitor operations, and respond faster.\n\nBring your inspection, monitoring, document, product, or visual automation challenge to SSA Soft. We can help you define the right computer vision solution and build it around your real business workflow.",
    button: { label: "Discuss Your Project", href: "/contact-us/" },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "How is computer vision different from normal image processing?",
        a: "Traditional image processing usually applies fixed rules to images. Computer vision uses AI and machine learning to understand visual data, detect patterns, and support decisions based on what appears in an image or video.",
      },
      {
        q: "Do we need our own image or video data?",
        a: "In most cases, yes. Computer vision models need relevant images, videos, labels, or samples from your business environment. If you do not have enough data, SSA Soft can help plan collection, labeling, and preparation.",
      },
      {
        q: "Can computer vision work in real time?",
        a: "Yes. Some computer vision systems can work in real time using cameras, edge devices, on-premise systems, or cloud-based processing. The best setup depends on speed, accuracy, cost, and privacy needs.",
      },
      {
        q: "Can computer vision detect product defects?",
        a: "Yes. Computer vision can detect scratches, cracks, missing parts, wrong labels, packaging issues, shape problems, and other visible defects when the model is trained with relevant examples.",
      },
      {
        q: "Is facial recognition part of computer vision?",
        a: "Yes. Facial recognition is a computer vision use case, but it must be handled carefully with privacy, consent, security, and legal requirements.",
      },
    ],
  },
};

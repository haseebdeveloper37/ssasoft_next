import { Bot, MessageSquare, Lightbulb, ScanEye, Sparkles, Workflow, Brain, Languages, TrendingUp, Cog, Repeat,
  Building2, Cloud, Boxes, Rocket, Plug, History, Server, Wrench, Smartphone, Globe, ShoppingCart, Code2, Layout, AppWindow, Megaphone, FileText, Search, Share2, LucideIcon } from "lucide-react";
export type Item = { label: string; href: string; icon: LucideIcon };
export type Category = { label: string; href: string; icon: LucideIcon; items: Item[] };
const s = (p: string) => `/services/${p}/`;
export const services: Category[] = [
 { label: "Ai Development", href: s("ai-development"), icon: Brain, items: [
  { label: "AI Agent Development Services", href: s("ai-development/ai-agent"), icon: Bot },
  { label: "AI ChatBot Development Services", href: s("ai-development/ai-chatbot"), icon: MessageSquare },
  { label: "AI Consulting Services", href: s("ai-development/ai-consulting"), icon: Lightbulb },
  { label: "Computer Vision Development Services", href: s("ai-development/computer-vision-development"), icon: ScanEye },
  { label: "Generative AI Development Services", href: s("ai-development/generative-ai"), icon: Sparkles },
  { label: "Intelligent Automation Services", href: s("ai-development/intelligent-automation"), icon: Workflow },
  { label: "Machine Learning Development Services", href: s("ai-development/machine-learning-development"), icon: Brain },
  { label: "Natural Language Processing Services", href: s("ai-development/natural-language-processing-nlp"), icon: Languages },
  { label: "Predictive Analytics Services", href: s("ai-development/predictive-analytics"), icon: TrendingUp },
  { label: "Robotic Process Automation Development Services", href: s("ai-development/robotic-process-automation-rpa"), icon: Cog },
  { label: "Workflow Automation Services", href: s("ai-development/workflow-automation"), icon: Repeat }]},
 { label: "Custom Software Development", href: s("custom-software-development"), icon: AppWindow, items: [
  { label: "Enterprise Software Development Services", href: s("custom-software-development/enterprise-software-development"), icon: Building2 },
  { label: "SaaS Development Services", href: s("custom-software-development/saas-development"), icon: Cloud },
  { label: "Software Development Consulting Services", href: s("custom-software-development/software-development-consulting"), icon: Lightbulb },
  { label: "Software Product Development Services", href: s("custom-software-development/software-product-development"), icon: Boxes },
  { label: "MVP Development Services", href: s("custom-software-development/mvp-development"), icon: Rocket },
  { label: "API Development Services", href: s("custom-software-development/api-development"), icon: Plug },
  { label: "Legacy Application Modernization Services", href: s("custom-software-development/legacy-application-modernization"), icon: History },
  { label: "Cloud-Native Application Development Services", href: s("custom-software-development/cloud-native-application-development"), icon: Server },
  { label: "Software Integration Services", href: s("custom-software-development/software-integration"), icon: Workflow },
  { label: "Software Maintenance and Support Services", href: s("custom-software-development/software-maintenance-and-support"), icon: Wrench }]},
 { label: "Mobile App Development", href: s("mobile-app-development"), icon: Smartphone, items: [
  { label: "React Native App Development Services", href: s("mobile-app-development/react-native-app-development"), icon: Smartphone },
  { label: "iOS App Development Services", href: s("mobile-app-development/ios-app-development"), icon: Smartphone },
  { label: "Flutter App Development Services", href: s("mobile-app-development/flutter-app-development"), icon: Smartphone },
  { label: "Android App Development Services", href: s("mobile-app-development/android-app-development"), icon: Smartphone }]},
 { label: "Web Development Services", href: s("web-development"), icon: Globe, items: [
  { label: "Back End Development Services", href: s("web-development/back-end-development"), icon: Server },
  { label: "Front End Web Development Services", href: s("web-development/front-end-web-development"), icon: Layout },
  { label: "Web Application Development Services", href: s("web-development/web-application-development"), icon: Code2 },
  { label: "WordPress Development Services", href: s("web-development/wordpress-development"), icon: Globe }]},
 { label: "Ecommerce Development Services", href: s("ecommerce-development"), icon: ShoppingCart, items: [
  { label: "Shopify Development Services", href: s("ecommerce-development/shopify-development"), icon: ShoppingCart }]},
 { label: "Digital Marketing Services", href: s("digital-marketing"), icon: Megaphone, items: [
  { label: "Content Marketing Services", href: s("digital-marketing/content-marketing"), icon: FileText },
  { label: "SEO Services Built Around Search Intent", href: s("digital-marketing/seo-services"), icon: Search },
  { label: "Social Media Marketing", href: s("digital-marketing/social-media-marketing"), icon: Share2 }]},
];

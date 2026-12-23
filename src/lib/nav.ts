/** icon: path of the mega menu icon in /public/icons/mega/, copied from the live site. */
export type Item = { label: string; href: string; icon: string };
/** activeIcon: the blue version shown while the category tab is selected. */
export type Category = { label: string; href: string; icon: string; activeIcon: string; items: Item[] };
const s = (p: string) => `/services/${p}/`;
const i = (name: string) => `/icons/mega/${name}.svg`;
export const services: Category[] = [
 { label: "Ai Development", href: s("ai-development"), icon: i("ai-development"), activeIcon: i("ai-development-active"), items: [
  { label: "AI Agent Development Services", href: s("ai-development/ai-agent"), icon: i("ai-agent") },
  { label: "AI ChatBot Development Services", href: s("ai-development/ai-chatbot"), icon: i("ai-chatbot") },
  { label: "AI Consulting Services", href: s("ai-development/ai-consulting"), icon: i("ai-consulting") },
  { label: "Computer Vision Development Services", href: s("ai-development/computer-vision-development"), icon: i("computer-vision-development") },
  { label: "Generative AI Development Services", href: s("ai-development/generative-ai"), icon: i("generative-ai") },
  { label: "Intelligent Automation Services", href: s("ai-development/intelligent-automation"), icon: i("intelligent-automation") },
  { label: "Machine Learning Development Services", href: s("ai-development/machine-learning-development"), icon: i("machine-learning-development") },
  { label: "Natural Language Processing Services", href: s("ai-development/natural-language-processing-nlp"), icon: i("natural-language-processing-nlp") },
  { label: "Predictive Analytics Services", href: s("ai-development/predictive-analytics"), icon: i("predictive-analytics") },
  { label: "Robotic Process Automation Development Services", href: s("ai-development/robotic-process-automation-rpa"), icon: i("robotic-process-automation-rpa") },
  { label: "Workflow Automation Services", href: s("ai-development/workflow-automation"), icon: i("workflow-automation") }]},
 { label: "Custom Software Development", href: s("custom-software-development"), icon: i("custom-software-development"), activeIcon: i("custom-software-development-active"), items: [
  { label: "Enterprise Software Development Services", href: s("custom-software-development/enterprise-software-development"), icon: i("enterprise-software-development") },
  { label: "SaaS Development Services", href: s("custom-software-development/saas-development"), icon: i("saas-development") },
  { label: "Software Development Consulting Services", href: s("custom-software-development/software-development-consulting"), icon: i("software-development-consulting") },
  { label: "Software Product Development Services", href: s("custom-software-development/software-product-development"), icon: i("software-product-development") },
  { label: "Minimum Viable Product MVP Development Services", href: s("custom-software-development/mvp-development"), icon: i("mvp-development") },
  { label: "API Development Services", href: s("custom-software-development/api-development"), icon: i("api-development") },
  { label: "Legacy Application Modernization Services", href: s("custom-software-development/legacy-application-modernization"), icon: i("legacy-application-modernization") },
  { label: "Cloud-Native Application Development Services", href: s("custom-software-development/cloud-native-application-development"), icon: i("cloud-native-application-development") },
  { label: "Software Integration Services", href: s("custom-software-development/software-integration"), icon: i("software-integration") },
  { label: "Software Maintenance and Support Services", href: s("custom-software-development/software-maintenance-and-support"), icon: i("software-maintenance-and-support") }]},
 { label: "Mobile App Development", href: s("mobile-app-development"), icon: i("mobile-app-development"), activeIcon: i("mobile-app-development-active"), items: [
  { label: "React Native App Development Services", href: s("mobile-app-development/react-native-app-development"), icon: i("react-native-app-development") },
  { label: "iOS App Development Services", href: s("mobile-app-development/ios-app-development"), icon: i("ios-app-development") },
  { label: "Flutter App Development Services", href: s("mobile-app-development/flutter-app-development"), icon: i("flutter-app-development") },
  { label: "Android App Development Services", href: s("mobile-app-development/android-app-development"), icon: i("android-app-development") }]},
 { label: "Web Development Services", href: s("web-development"), icon: i("web-development"), activeIcon: i("web-development-active"), items: [
  { label: "Back End Development Services", href: s("web-development/back-end-development"), icon: i("back-end-development") },
  { label: "Front End Web Development Services", href: s("web-development/front-end-web-development"), icon: i("front-end-web-development") },
  { label: "Web Application Development Services", href: s("web-development/web-application-development"), icon: i("web-application-development") },
  { label: "WordPress Development Services", href: s("web-development/wordpress-development"), icon: i("wordpress-development") }]},
 { label: "Ecommerce Development Services", href: s("ecommerce-development"), icon: i("ecommerce-development"), activeIcon: i("ecommerce-development-active"), items: [
  { label: "Shopify Development Services", href: s("ecommerce-development/shopify-development"), icon: i("shopify-development") }]},
 { label: "Digital Marketing Services", href: s("digital-marketing"), icon: i("digital-marketing"), activeIcon: i("digital-marketing-active"), items: [
  { label: "Content Marketing Services", href: s("digital-marketing/content-marketing"), icon: i("content-marketing") },
  { label: "SEO Services Built Around Search Intent", href: s("digital-marketing/seo-services"), icon: i("seo-services") },
  { label: "Social Media Marketing", href: s("digital-marketing/social-media-marketing"), icon: i("social-media-marketing") }]},
];

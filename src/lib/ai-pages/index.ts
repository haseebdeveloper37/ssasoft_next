import type { Metadata } from "next";
import { aiAgent } from "./ai-agent";
import { aiChatbot } from "./ai-chatbot";
import { aiConsulting } from "./ai-consulting";
import { computerVisionDevelopment } from "./computer-vision-development";
import { generativeAi } from "./generative-ai";
import { intelligentAutomation } from "./intelligent-automation";
import { machineLearningDevelopment } from "./machine-learning-development";
import { naturalLanguageProcessing } from "./natural-language-processing-nlp";
import { predictiveAnalytics } from "./predictive-analytics";
import { roboticProcessAutomation } from "./robotic-process-automation-rpa";
import { workflowAutomation } from "./workflow-automation";
import { enterpriseSoftwareDevelopment } from "./enterprise-software-development";
import { saasDevelopment } from "./saas-development";
import { softwareDevelopmentConsulting } from "./software-development-consulting";
import { softwareProductDevelopment } from "./software-product-development";
import { mvpDevelopment } from "./mvp-development";
import { apiDevelopment } from "./api-development";
import { legacyApplicationModernization } from "./legacy-application-modernization";
import { cloudNativeApplicationDevelopment } from "./cloud-native-application-development";
import { softwareIntegration } from "./software-integration";
import { softwareMaintenanceAndSupport } from "./software-maintenance-and-support";
import { reactNativeAppDevelopment } from "./react-native-app-development";
import { iosAppDevelopment } from "./ios-app-development";
import { flutterAppDevelopment } from "./flutter-app-development";
import { androidAppDevelopment } from "./android-app-development";
import { backEndDevelopment } from "./back-end-development";
import { frontEndWebDevelopment } from "./front-end-web-development";
import { webApplicationDevelopment } from "./web-application-development";
import { wordpressDevelopment } from "./wordpress-development";
import { shopifyDevelopment } from "./shopify-development";
import { contentMarketing } from "./content-marketing";
import { seoServices } from "./seo-services";
import { socialMediaMarketing } from "./social-media-marketing";
import { aiDevelopment } from "./ai-development";
import type { AiPageContent } from "./types";
import { pageMetadata } from "@/lib/seo";

export { aiDevelopment };

/** AI Development sub-service pages, keyed by their URL slug. Add a content file here to publish a new page. */
export const aiSubPages: Record<string, AiPageContent> = {
  "ai-agent": aiAgent,
  "ai-chatbot": aiChatbot,
  "ai-consulting": aiConsulting,
  "computer-vision-development": computerVisionDevelopment,
  "generative-ai": generativeAi,
  "intelligent-automation": intelligentAutomation,
  "machine-learning-development": machineLearningDevelopment,
  "natural-language-processing-nlp": naturalLanguageProcessing,
  "predictive-analytics": predictiveAnalytics,
  "robotic-process-automation-rpa": roboticProcessAutomation,
  "workflow-automation": workflowAutomation,
};

/** Custom Software Development sub-service pages, keyed by their URL slug. */
export const customSoftwareSubPages: Record<string, AiPageContent> = {
  "enterprise-software-development": enterpriseSoftwareDevelopment,
  "saas-development": saasDevelopment,
  "software-development-consulting": softwareDevelopmentConsulting,
  "software-product-development": softwareProductDevelopment,
  "mvp-development": mvpDevelopment,
  "api-development": apiDevelopment,
  "legacy-application-modernization": legacyApplicationModernization,
  "cloud-native-application-development": cloudNativeApplicationDevelopment,
  "software-integration": softwareIntegration,
  "software-maintenance-and-support": softwareMaintenanceAndSupport,
};

export function aiPageMetadata(page: AiPageContent): Metadata {
  return pageMetadata({ title: page.meta.title, description: page.meta.description, path: page.path });
}

/** Mobile App Development sub-service pages, keyed by their URL slug. */
export const mobileAppSubPages: Record<string, AiPageContent> = {
  "react-native-app-development": reactNativeAppDevelopment,
  "ios-app-development": iosAppDevelopment,
  "flutter-app-development": flutterAppDevelopment,
  "android-app-development": androidAppDevelopment,
};

/** Web Development sub-service pages, keyed by their URL slug. */
export const webDevelopmentSubPages: Record<string, AiPageContent> = {
  "back-end-development": backEndDevelopment,
  "front-end-web-development": frontEndWebDevelopment,
  "web-application-development": webApplicationDevelopment,
  "wordpress-development": wordpressDevelopment,
};
/** Ecommerce Development sub-service pages, keyed by their URL slug. */
export const ecommerceSubPages: Record<string, AiPageContent> = {
  "shopify-development": shopifyDevelopment,
};
/** Digital Marketing sub-service pages, keyed by their URL slug. */
export const digitalMarketingSubPages: Record<string, AiPageContent> = {
  "content-marketing": contentMarketing,
  "seo-services": seoServices,
  "social-media-marketing": socialMediaMarketing,
};

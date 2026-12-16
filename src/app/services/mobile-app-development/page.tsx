import type { Metadata } from "next";
import AiServicePage from "@/components/services/ai-development/AiServicePage";
import { aiPageMetadata } from "@/lib/ai-pages";
import { mobileAppDevelopment } from "@/lib/ai-pages/mobile-app-development";

export const metadata: Metadata = aiPageMetadata(mobileAppDevelopment);

export default function MobileAppDevelopmentPage() {
  return <AiServicePage content={mobileAppDevelopment} />;
}

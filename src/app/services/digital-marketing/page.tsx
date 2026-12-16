import type { Metadata } from "next";
import AiServicePage from "@/components/services/ai-development/AiServicePage";
import { aiPageMetadata } from "@/lib/ai-pages";
import { digitalMarketing } from "@/lib/ai-pages/digital-marketing";

export const metadata: Metadata = aiPageMetadata(digitalMarketing);

export default function DigitalMarketingPage() {
  return <AiServicePage content={digitalMarketing} />;
}

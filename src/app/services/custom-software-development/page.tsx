import type { Metadata } from "next";
import AiServicePage from "@/components/services/ai-development/AiServicePage";
import { aiPageMetadata } from "@/lib/ai-pages";
import { customSoftwareDevelopment } from "@/lib/ai-pages/custom-software-development";

export const metadata: Metadata = aiPageMetadata(customSoftwareDevelopment);

export default function CustomSoftwareDevelopmentPage() {
  return <AiServicePage content={customSoftwareDevelopment} />;
}

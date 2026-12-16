import type { Metadata } from "next";
import AiServicePage from "@/components/services/ai-development/AiServicePage";
import { aiDevelopment, aiPageMetadata } from "@/lib/ai-pages";

export const metadata: Metadata = aiPageMetadata(aiDevelopment);

export default function AiDevelopmentPage() {
  return <AiServicePage content={aiDevelopment} />;
}

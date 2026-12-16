import type { Metadata } from "next";
import AiServicePage from "@/components/services/ai-development/AiServicePage";
import { aiPageMetadata } from "@/lib/ai-pages";
import { webDevelopment } from "@/lib/ai-pages/web-development";

export const metadata: Metadata = aiPageMetadata(webDevelopment);

export default function WebDevelopmentPage() {
  return <AiServicePage content={webDevelopment} />;
}

import type { Metadata } from "next";
import AiServicePage from "@/components/services/ai-development/AiServicePage";
import { aiPageMetadata } from "@/lib/ai-pages";
import { ecommerceDevelopment } from "@/lib/ai-pages/ecommerce-development";

export const metadata: Metadata = aiPageMetadata(ecommerceDevelopment);

export default function EcommerceDevelopmentPage() {
  return <AiServicePage content={ecommerceDevelopment} />;
}

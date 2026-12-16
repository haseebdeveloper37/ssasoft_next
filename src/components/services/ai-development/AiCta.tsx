import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AiPageContent } from "@/lib/ai-pages/types";
import Rich from "./Rich";

export default function AiCta({ content }: { content: AiPageContent["cta"] }) {
  return (
    <section className="ai-cta" aria-labelledby="ai-cta-heading">
      <Image className="ai-cta-bg" src="/images/ai-cta-team.webp" alt="" fill sizes="100vw" />
      <div className="ai-container ai-cta-inner">
        <h2 id="ai-cta-heading">
          <Rich text={content.title} />
        </h2>
        {content.text.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Link className="ai-cta-btn" href={content.button.href}>
          {content.button.label}
          <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

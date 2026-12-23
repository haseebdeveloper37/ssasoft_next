import JsonLd from "@/components/seo/JsonLd";
import KeepCase from "@/components/KeepCase";
import type { AiPageContent } from "@/lib/ai-pages/types";

export default function AiFaq({ content }: { content: AiPageContent["faq"] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section className="ai-faq" aria-labelledby="ai-faq-heading">
      <div className="ai-container">
        <h2 id="ai-faq-heading" className="ai-title">
          <KeepCase text={content.title} />
        </h2>
        <div className="ai-faq-list">
          {content.items.map(({ q, a }) => (
            <details key={q} className="ai-faq-item">
              <summary>
                <span className="ai-faq-icon" aria-hidden="true" />
                {q}
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={schema} />
    </section>
  );
}

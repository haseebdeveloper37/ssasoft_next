import Image from "next/image";
import type { AiPageContent } from "@/lib/ai-pages/types";
import Rich from "./Rich";

export default function AiWhyMatters({ content }: { content: AiPageContent["why"] }) {
  return (
    <section className="ai-why" aria-labelledby="ai-why-heading">
      <div className="ai-container ai-why-grid">
        <div className="ai-why-copy">
          <p className="ai-kicker">{content.kicker}</p>
          <h2 id="ai-why-heading" className="ai-title">
            <Rich text={content.title} />
          </h2>
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <Rich text={paragraph} />
            </p>
          ))}
        </div>

        <aside className="ai-why-card-wrap">
          <div className="ai-why-card">
            <p className="ai-why-card-title">{content.card.title}</p>
            <Image className="ai-why-card-img" src={content.card.image} alt="" width={285} height={161} />
            <ul>
              {content.card.items.map((item) => (
                <li key={item}>
                  <span className="ai-why-check" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

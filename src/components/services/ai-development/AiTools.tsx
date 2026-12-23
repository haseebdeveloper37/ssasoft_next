import type { CSSProperties } from "react";
import KeepCase from "@/components/KeepCase";
import type { AiPageContent } from "@/lib/ai-pages/types";
import Rich from "./Rich";

export default function AiTools({ content }: { content: AiPageContent["tools"] }) {
  return (
    <section className="ai-tools" aria-labelledby="ai-tools-heading">
      <div className="ai-container">
        <div className="ai-tools-head">
          <p className="ai-kicker">{content.kicker}</p>
          <h2 id="ai-tools-heading" className="ai-title">
            <Rich text={content.title} />
          </h2>
          <p>{content.text}</p>
        </div>

        <div className="ai-tools-grid">
          {content.groups.map(({ title, cols = 1, items }) => (
            <div
              key={title}
              className={`ai-tools-card${cols === 2 ? " is-wide" : cols > 2 ? " is-full" : ""}`}
              style={{ "--cols": cols } as CSSProperties}
            >
              <h3><KeepCase text={title} /></h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

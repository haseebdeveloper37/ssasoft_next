import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AiPageContent } from "@/lib/ai-pages/types";
import Rich from "./Rich";

export default function AiSolutions({ content }: { content: AiPageContent["solutions"] }) {
  return (
    <section className="ai-solutions" aria-labelledby="ai-solutions-heading">
      <div className="ai-container">
        <div className="ai-solutions-head">
          <p className="ai-kicker">{content.kicker}</p>
          <h2 id="ai-solutions-heading" className="ai-title">
            <Rich text={content.title} />
          </h2>
          {content.text && <p>{content.text}</p>}
        </div>
        <ul className="ai-solutions-grid">
          {content.items.map(({ title, text, href, icon: Icon }) => {
            const body = (
              <>
                <span className="ai-solution-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.8} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </>
            );
            return (
              <li key={title}>
                {href ? (
                  <Link className="ai-solution" href={href}>
                    {body}
                    <span className="ai-solution-arrow" aria-hidden="true">
                      <ArrowRight size={14} strokeWidth={2.4} />
                    </span>
                  </Link>
                ) : (
                  <div className="ai-solution">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

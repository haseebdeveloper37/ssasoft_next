import Link from "next/link";
import KeepCase from "@/components/KeepCase";
import { ArrowRight } from "lucide-react";
import type { AiPageContent } from "@/lib/ai-pages/types";
import Rich from "./Rich";

/**
 * `icons`: the live site's icon for each card, by card title (see live-icons.ts); cards without one keep their Lucide icon.
 * Cards without their own link point to "#", as on the live site, so the arrow shows on hover.
 */
export default function AiSolutions({ content, icons }: { content: AiPageContent["solutions"]; icons?: Record<string, string> }) {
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
                  {icons?.[title] ? (
                    <img src={icons[title]} alt="" width={28} height={28} />
                  ) : (
                    <Icon size={24} strokeWidth={1.8} />
                  )}
                </span>
                <h3><KeepCase text={title} /></h3>
                <p>{text}</p>
              </>
            );
            return (
              <li key={title}>
                <Link className="ai-solution" href={href ?? "#"}>
                  {body}
                  <span className="ai-solution-arrow" aria-hidden="true">
                    <ArrowRight size={15} strokeWidth={2.6} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

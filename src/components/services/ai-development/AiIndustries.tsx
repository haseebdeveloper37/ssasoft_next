import Image from "next/image";
import KeepCase from "@/components/KeepCase";
import { ArrowRight } from "lucide-react";
import type { AiPageContent } from "@/lib/ai-pages/types";
import Rich from "./Rich";

export default function AiIndustries({ content }: { content: AiPageContent["industries"] }) {
  return (
    <section className="ai-industries" aria-labelledby="ai-industries-heading">
      <div className="ai-container">
        <div className="ai-industries-head">
          <div>
            <p className="ai-kicker">{content.kicker}</p>
            <h2 id="ai-industries-heading" className="ai-title">
              <Rich text={content.title} />
            </h2>
            <p>{content.text}</p>
          </div>
          <Image
            className="ai-industries-banner"
            src={content.banner}
            alt="Business team reviewing AI analytics on a holographic display"
            width={427}
            height={144}
            sizes="(max-width: 1024px) 90vw, 533px"
          />
        </div>

        <ul className="ai-industries-grid">
          {content.items.map((item) => {
            const inner = (
              <>
                <Image className="ai-industry-img" src={item.image} alt={`${item.title} industry`} width={135} height={180} sizes="135px" />
                <div className="ai-industry-copy">
                  <h3><KeepCase text={item.title} /></h3>
                  <p>{item.text}</p>
                </div>
                <span className="ai-industry-arrow" aria-hidden="true">
                  <ArrowRight size={18} strokeWidth={2.6} />
                </span>
              </>
            );
            // "#" is a placeholder until industry pages exist: render the same card without a dead link.
            const linked = item.href && item.href !== "#";
            return (
              <li key={item.title}>
                {linked ? (
                  <a className="ai-industry" href={item.href}>{inner}</a>
                ) : (
                  <div className="ai-industry">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

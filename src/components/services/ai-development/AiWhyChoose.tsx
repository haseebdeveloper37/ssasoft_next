import Image from "next/image";
import KeepCase from "@/components/KeepCase";
import type { AiPageContent } from "@/lib/ai-pages/types";
import Rich from "./Rich";

type Reason = AiPageContent["whyChoose"]["reasons"][number];

function Column({ items, side }: { items: Reason[]; side: "left" | "right" }) {
  return (
    <ul className={`ai-choose-col ai-choose-col--${side}`}>
      {items.map((item) => (
        <li key={item.title} className="ai-choose-card">
          <h3><KeepCase text={item.title} /></h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function AiWhyChoose({ content }: { content: AiPageContent["whyChoose"] }) {
  const half = Math.ceil(content.reasons.length / 2);

  return (
    <section className="ai-choose" aria-labelledby="ai-choose-heading">
      <div className="ai-container">
        <div className="ai-choose-head">
          <p className="ai-kicker">{content.kicker}</p>
          <h2 id="ai-choose-heading" className="ai-title">
            <Rich text={content.title} />
          </h2>
          {content.text && <p>{content.text}</p>}
        </div>

        <div className="ai-choose-layout">
          <Column items={content.reasons.slice(0, half)} side="left" />
          <Image
            className="ai-choose-img"
            src={content.image}
            alt="Hand tapping a tablet surrounded by AI process icons"
            width={590}
            height={559}
            sizes="(max-width: 1024px) 360px, 440px"
          />
          <Column items={content.reasons.slice(half)} side="right" />
        </div>
      </div>
    </section>
  );
}

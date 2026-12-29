import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrainCircuit, type LucideIcon } from "lucide-react";
import type { AiPageContent, HeroIconKey } from "@/lib/ai-pages/types";
import Rich from "./Rich";

const stroke = { stroke: "white", strokeWidth: 3.26347, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="53" height="53" viewBox="0 0 53 53" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons: Record<HeroIconKey, ReactNode> = {
  agents: (
    <Icon>
        {[
          "M26.1 43.5V47.9", "M26.1 4.35V8.7", "M37 43.5V47.9", "M37 4.35V8.7", "M4.35 26.1H8.7", "M4.35 37H8.7",
          "M4.35 15.2H8.7", "M43.5 26.1H47.9", "M43.5 37H47.9", "M43.5 15.2H47.9", "M15.2 43.5V47.9", "M15.2 4.35V8.7",
        ].map((d) => (
          <path key={d} d={d} {...stroke} />
        ))}
        <rect x="10.33" y="10.33" width="31.55" height="31.55" rx="1.63" stroke="white" strokeWidth="3.26347" />
        <rect x="19" y="19" width="14.2" height="14.2" rx="1.63" stroke="white" strokeWidth="3.26347" />
    </Icon>
  ),
  automation: (
    <Icon>
        <rect x="8.16" y="8.16" width="14.14" height="14.14" rx="1.63" stroke="white" strokeWidth="3.26347" />
        <path d="M15.23 23.93V32.63C15.23 35.04 17.18 36.99 19.58 36.99H28.28" {...stroke} />
        <rect x="29.91" y="29.92" width="14.14" height="14.14" rx="1.63" stroke="white" strokeWidth="3.26347" />
    </Icon>
  ),
  analytics: (
    <Icon>
        <path d="M6.53 6.53V41.34C6.53 43.74 8.47 45.69 10.88 45.69H45.69" {...stroke} />
        <path d="M39.16 36.99V19.58" {...stroke} />
        <path d="M28.28 36.99V10.88" {...stroke} />
        <path d="M17.4 36.99V30.46" {...stroke} />
    </Icon>
  ),
  dataflow: (
    <Icon>
        <path d="M45.69 10.88C45.69 14.48 36.92 17.4 26.11 17.4C15.29 17.4 6.53 14.48 6.53 10.88C6.53 7.27 15.29 4.35 26.11 4.35C36.92 4.35 45.69 7.27 45.69 10.88Z" {...stroke} />
        <path d="M6.53 10.88V41.34C6.53 44.94 15.29 47.86 26.11 47.86C36.92 47.86 45.69 44.94 45.69 41.34V10.88" {...stroke} />
        <path d="M6.53 26.11C6.53 29.71 15.29 32.63 26.11 32.63C36.92 32.63 45.69 29.71 45.69 26.11" {...stroke} />
    </Icon>
  ),
  decisions: <BrainCircuit size={53} strokeWidth={1.5} color="white" aria-hidden="true" />,
};

function cardIcon(icon: HeroIconKey | LucideIcon) {
  if (typeof icon === "string") return icons[icon];
  const Icon = icon;
  return <Icon size={53} strokeWidth={1.5} color="white" aria-hidden="true" />;
}

/** `icons`: the live site's icon for each card, by card label (see live-icons.ts); cards without one keep their built-in icon. */
export default function AiHero({ content, icons }: { content: AiPageContent["hero"]; icons?: Record<string, string> }) {
  return (
    <section className="ai-hero" aria-labelledby="ai-hero-heading">
      <Image className="ai-hero-bg" src="/images/ai-hero-robot.png" alt="" fill sizes="100vw" priority />
      <div className="ai-container ai-hero-grid">
        <div className="ai-hero-copy">
          <h1 id="ai-hero-heading" className={content.inlineGradient ? "is-inline" : content.fitTitle ? "is-fit" : undefined}>
            <Rich text={content.title} />
          </h1>
          {content.text.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Link className="ai-btn" href={content.cta.href}>
            {content.cta.label}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <ul className="ai-hero-cards">
          {content.cards.map((card) => (
            <li key={card.label} className="ai-hero-card">
              {icons?.[card.label] ? (
                <img className="ai-hero-ico" src={icons[card.label]} alt="" width={35} height={35} />
              ) : (
                cardIcon(card.icon)
              )}
              <span>{card.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import type { LucideIcon } from "lucide-react";

/**
 * Text that may contain light markup, rendered by <Rich>:
 *   [words]   -> gradient text
 *   **words** -> bold
 *   \n        -> line break
 */
export type RichText = string;

export type HeroIconKey = "agents" | "automation" | "analytics" | "dataflow" | "decisions";

export type AiPageContent = {
  /** URL path, e.g. "/services/ai-development/ai-agent/". */
  path: string;
  meta: { title: string; description: string };
  hero: {
    title: RichText;
    /** Keep the [gradient] words inline with the rest of the title (break lines with "\n") instead of on their own line. */
    inlineGradient?: boolean;
    /** Shrink the title slightly on narrow columns so each of its lines stays on one line (tablet and up). */
    fitTitle?: boolean;
    /** Separate paragraphs with "\n\n". */
    text: string;
    cta: { label: string; href: string };
    /** A built-in icon key or any Lucide icon. */
    cards: { label: string; icon: HeroIconKey | LucideIcon }[];
  };
  why: {
    kicker: string;
    title: RichText;
    paragraphs: RichText[];
    card: { title: string; image: string; items: string[] };
  };
  solutions: {
    kicker: string;
    title: RichText;
    text?: string;
    items: { title: string; text: string; icon: LucideIcon; href?: string }[];
  };
  process: {
    kicker: string;
    title: RichText;
    text: string;
    center: { title: RichText; text: string };
    /** Steps go clockwise from the top right. `angle` (degrees, 0 = right, 90 = bottom) overrides the even spacing. */
    steps: { title: string; text: string; icon: string; size: number; angle?: number }[];
  };
  tools: {
    kicker: string;
    title: RichText;
    text: string;
    /** `cols` = item columns inside the card: 1 (default), 2 (half width) or more (full width). */
    groups: { title: string; cols?: number; items: string[] }[];
  };
  industries: {
    kicker: string;
    title: RichText;
    text: string;
    banner: string;
    items: { title: string; text: string; image: string; href: string }[];
  };
  whyChoose: {
    kicker: string;
    title: RichText;
    text?: string;
    image: string;
    /** Split evenly: first half on the left of the image, second half on the right. */
    reasons: { title: string; text: string }[];
  };
  /** `text`: separate paragraphs with "\n\n". */
  cta: { title: RichText; text: string; button: { label: string; href: string } };
  faq: { title: string; items: { q: string; a: string }[] };
};

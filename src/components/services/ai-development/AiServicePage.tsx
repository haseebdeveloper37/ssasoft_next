import type { AiPageContent } from "@/lib/ai-pages/types";
import { inter } from "@/lib/fonts";
import JsonLd from "@/components/seo/JsonLd";
import { services } from "@/lib/nav";
import { serviceNode, webPageJsonLd } from "@/lib/seo";
import { liveIcons } from "@/lib/ai-pages/live-icons";
import AiCta from "./AiCta";
import AiFaq from "./AiFaq";
import AiHero from "./AiHero";
import AiIndustries from "./AiIndustries";
import AiProcess from "./AiProcess";
import AiSolutions from "./AiSolutions";
import AiTools from "./AiTools";
import AiWhyChoose from "./AiWhyChoose";
import AiWhyMatters from "./AiWhyMatters";

/** Home › Services › Section › Page, named after the menu labels. */
function crumbsFor(path: string) {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }];
  const category = services.find((c) => path.startsWith(c.href));
  if (category) {
    crumbs.push({ name: category.label, path: category.href });
    const item = category.items.find((i) => i.href === path);
    if (item) crumbs.push({ name: item.label, path: item.href });
  }
  return crumbs;
}

/** Shared layout for the AI Development page and its sub-service pages. */
export default function AiServicePage({ content }: { content: AiPageContent }) {
  const crumbs = crumbsFor(content.path);
  const icons = liveIcons[content.path];
  // Service name without the "[gradient]" markup and line breaks used in the hero title.
  const name = content.hero.title.replace(/[[\]]/g, "").replace(/\s*\n\s*/g, " ").trim();
  return (
    <main className={`ai-page ${inter.variable}`}>
      <JsonLd
        data={webPageJsonLd({
          title: content.meta.title,
          description: content.meta.description,
          path: content.path,
          crumbs,
          extra: [serviceNode({ name, description: content.meta.description, path: content.path })],
        })}
      />
      <AiHero content={content.hero} icons={icons?.hero} />
      <AiWhyMatters content={content.why} />
      <AiSolutions content={content.solutions} icons={icons?.cards} />
      <AiProcess content={content.process} />
      <AiTools content={content.tools} />
      <AiIndustries content={content.industries} />
      <AiWhyChoose content={content.whyChoose} />
      <AiCta content={content.cta} />
      <AiFaq content={content.faq} />
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export type Crumb = { name: string; path: string };

/** The site's purple breadcrumb banner, with any number of levels and BreadcrumbList JSON-LD. */
export default function BlogBreadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav className="about-breadcrumb" aria-label="Breadcrumb">
        <Image className="section-bg" src="/images/about-breadcrumb.jpg" alt="" fill sizes="100vw" priority />
        <ol className="about-breadcrumb-container blog-breadcrumb">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="blog-crumb" aria-current={last ? "page" : undefined}>
                {i > 0 && <ChevronRight className="about-breadcrumb-separator" size={22} strokeWidth={3} aria-hidden="true" />}
                {last ? <span>{c.name}</span> : <Link href={c.path}>{c.name}</Link>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

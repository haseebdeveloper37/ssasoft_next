import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// Purple "Home > Page" banner shared by inner pages (same look as the About page).
export default function PageBreadcrumb({ label }: { label: string }) {
  return (
    <nav className="about-breadcrumb" aria-label="Breadcrumb">
      <Image className="section-bg" src="/images/about-breadcrumb.jpg" alt="" fill sizes="100vw" priority />
      <ol className="about-breadcrumb-container">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li className="about-breadcrumb-separator" aria-hidden="true">
          <ChevronRight size={22} strokeWidth={3} />
        </li>
        <li aria-current="page">{label}</li>
      </ol>
    </nav>
  );
}

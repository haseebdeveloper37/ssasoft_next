import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// Shared page breadcrumb banner (About Us, Careers, ...).
export default function AboutBreadcrumb({ current = "About Us" }: { current?: string }) {
  return (
    <nav className="about-breadcrumb" aria-label="Breadcrumb">
      <Image
        className="section-bg"
        src="/images/about-breadcrumb.jpg"
        alt=""
        fill
        sizes="100vw"
        priority
      />
      <ol className="about-breadcrumb-container">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li className="about-breadcrumb-separator" aria-hidden="true">
          <ChevronRight size={22} strokeWidth={3} />
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

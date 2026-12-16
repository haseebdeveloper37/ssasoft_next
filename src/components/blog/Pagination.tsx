import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Numbered pagination: 1 … 4 5 [6] 7 8 … 20. `href(n)` builds the URL for page n. */
export default function Pagination({ page, totalPages, href }: { page: number; totalPages: number; href: (n: number) => string }) {
  if (totalPages <= 1) return null;
  const pages = [...new Set([1, page - 2, page - 1, page, page + 1, page + 2, totalPages])]
    .filter((n) => n >= 1 && n <= totalPages)
    .sort((a, b) => a - b);

  return (
    <nav className="blog-pagination" aria-label="Pagination">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" aria-label="Previous page"><ChevronLeft size={18} /></Link>
      ) : <span aria-hidden="true" className="is-disabled"><ChevronLeft size={18} /></span>}
      {pages.map((n, i) => (
        <span key={n} className="blog-pagination-item">
          {i > 0 && n - pages[i - 1] > 1 && <span className="blog-pagination-gap">…</span>}
          {n === page ? <span aria-current="page" className="is-current">{n}</span> : <Link href={href(n)}>{n}</Link>}
        </span>
      ))}
      {page < totalPages ? (
        <Link href={href(page + 1)} rel="next" aria-label="Next page"><ChevronRight size={18} /></Link>
      ) : <span aria-hidden="true" className="is-disabled"><ChevronRight size={18} /></span>}
    </nav>
  );
}

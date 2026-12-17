import { permanentRedirect } from "next/navigation";
import { BLOG_PATH } from "@/lib/blog";

// The blog home now lists every post on one page, so old /blog/page/N/ links go to /blog/.
export default function BlogPagedPage() {
  permanentRedirect(BLOG_PATH);
}

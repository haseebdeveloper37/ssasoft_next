import { blogMetadata } from "@/components/blog/archives";
import BlogIndex from "@/components/blog/BlogIndex";

// Cached and regenerated at most every 5 minutes; saving a post in the admin refreshes it immediately.
export const revalidate = 300;

export const metadata = blogMetadata(1);

export default function BlogPage() {
  return <BlogIndex />;
}

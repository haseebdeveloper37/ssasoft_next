import { BlogHome, blogMetadata, pageFromParam } from "@/components/blog/archives";

// Cached and regenerated at most every 5 minutes; saving a post in the admin refreshes it immediately.
export const revalidate = 300;

type Params = { params: Promise<{ page: string }> };
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Params) {
  return blogMetadata(pageFromParam((await params).page));
}

export default async function BlogPagedPage({ params }: Params) {
  return <BlogHome page={pageFromParam((await params).page)} />;
}

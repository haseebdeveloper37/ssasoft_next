import { CategoryArchive, categoryMetadata, pageFromParam } from "@/components/blog/archives";

// Cached and regenerated at most every 5 minutes; saving a post in the admin refreshes it immediately.
export const revalidate = 300;

type Params = { params: Promise<{ slug: string; page: string }> };
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Params) {
  const { slug, page } = await params;
  return categoryMetadata(slug, pageFromParam(page));
}

export default async function CategoryPagedPage({ params }: Params) {
  const { slug, page } = await params;
  return <CategoryArchive slug={slug} page={pageFromParam(page)} />;
}

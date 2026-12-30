import AuthorProfile, { authorMetadata } from "@/components/blog/AuthorProfile";
import { pageFromParam } from "@/components/blog/archives";

// Cached and regenerated at most every 5 minutes; saving a post or profile in the admin refreshes it immediately.
export const revalidate = 300;

type Params = { params: Promise<{ slug: string; page: string }> };
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Params) {
  const { slug, page } = await params;
  return authorMetadata(slug, pageFromParam(page));
}

export default async function AuthorPagedPage({ params }: Params) {
  const { slug, page } = await params;
  return <AuthorProfile slug={slug} page={pageFromParam(page)} />;
}

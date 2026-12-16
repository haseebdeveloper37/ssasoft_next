import { AuthorArchive, authorMetadata } from "@/components/blog/archives";

// Cached and regenerated at most every 5 minutes; saving a post in the admin refreshes it immediately.
export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Params) {
  return authorMetadata((await params).slug, 1);
}

export default async function AuthorPage({ params }: Params) {
  return <AuthorArchive slug={(await params).slug} page={1} />;
}

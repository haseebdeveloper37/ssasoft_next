import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BLOG_ROLES, isBlogManager, requirePageUser } from "@/lib/authz";
import { postPath } from "@/lib/blog";
import PostForm from "../PostForm";
import { loadFormOptions, loadPost } from "../formData";

export const metadata: Metadata = { title: "Edit Post" };

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requirePageUser(BLOG_ROLES);
  const post = await loadPost(id);
  if (!post) notFound();

  const manager = isBlogManager(user.role);
  if (!manager && post.authorUserId !== user.id) redirect("/admin/posts/?denied=1");

  const options = await loadFormOptions(user);
  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">Edit Post</h1>
        <Link className="adm-btn" href="/admin/posts/new/">Add New</Link>
      </div>
      <PostForm
        key={post.values.id}
        initial={post.values}
        {...options}
        canDelete={manager || !post.everPublished}
        publicPath={postPath(post.values.slug)}
      />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BLOG_ROLES, isBlogManager, requirePageUser } from "@/lib/authz";
import { postPath } from "@/lib/blog";
import TrashActions from "@/components/admin/TrashActions";
import PostForm from "../PostForm";
import { deletePost, restorePost } from "../actions";
import { loadFormOptions, loadPost } from "../formData";

export const metadata: Metadata = { title: "Edit Post" };

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requirePageUser(BLOG_ROLES);
  const post = await loadPost(id);
  if (!post) notFound();

  const manager = isBlogManager(user.role);
  if (!manager && post.authorUserId !== user.id) redirect("/admin/posts/?denied=1");

  if (post.trashed) {
    return (
      <>
        <div className="adm-page-head"><h1 className="adm-h1">{post.values.title || "(no title)"}</h1></div>
        <div className="adm-notice">
          <p>This post is in the Trash, so it can&apos;t be edited and isn&apos;t shown on the site. Restore it to edit it again.</p>
          <TrashActions
            id={post.values.id!} noun="post" trashed variant="buttons"
            onRestore={restorePost} onDelete={deletePost}
            deleteBlockedReason={!manager && post.everPublished ? "Only an editor or admin can permanently delete a published post." : undefined}
            redirectTo={{ delete: "/admin/posts/?status=TRASH" }}
          />
        </div>
        <p><Link href="/admin/posts/?status=TRASH">← Back to the Trash</Link></p>
      </>
    );
  }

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
        publicPath={postPath(post.values.slug)}
      />
    </>
  );
}

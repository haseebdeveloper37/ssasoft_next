import type { Metadata } from "next";
import { BLOG_ROLES, requirePageUser } from "@/lib/authz";
import { postPath } from "@/lib/blog";
import PostForm from "../PostForm";
import { emptyPost, loadFormOptions } from "../formData";

export const metadata: Metadata = { title: "Add New Post" };

export default async function NewPostPage() {
  const user = await requirePageUser(BLOG_ROLES);
  const options = await loadFormOptions(user);
  return (
    <>
      <h1 className="adm-h1">Add New Post</h1>
      <PostForm initial={emptyPost} {...options} canDelete={false} publicPath={postPath("your-post")} />
    </>
  );
}

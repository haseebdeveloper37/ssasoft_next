import { redirect } from "next/navigation";
import { BLOG_ROLES, HR_ROLES, requirePageUser } from "@/lib/authz";

export default async function DashboardHome({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const user = await requirePageUser();
  const { denied } = await searchParams;
  if (!denied && user.role === "HR") redirect("/admin/applications/");
  if (!denied && BLOG_ROLES.includes(user.role)) redirect("/admin/posts/");
  if (!denied && HR_ROLES.includes(user.role)) redirect("/admin/applications/");
  return (
    <>
      <h1 className="adm-h1">Dashboard</h1>
      {denied && <p className="adm-field-error">You don&apos;t have access to that section.</p>}
      <p className="adm-muted">More modules (Case Studies) will appear here as they are built.</p>
    </>
  );
}

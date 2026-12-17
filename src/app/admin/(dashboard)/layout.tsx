import Link from "next/link";
import { requirePageUser, BLOG_ROLES, BLOG_MANAGER_ROLES, CASE_STUDY_ROLES, HR_ROLES, SUBMISSION_ROLES, USER_ADMIN_ROLES } from "@/lib/authz";
import { ROLE_LABEL } from "@/lib/roles";
import { db } from "@/lib/db";
import { logout } from "../login/actions";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePageUser();
  const isHr = HR_ROLES.includes(user.role);
  const canSeeSubmissions = SUBMISSION_ROLES.includes(user.role);
  const [newApplications, newSubmissions] = await Promise.all([
    isHr ? db.application.count({ where: { status: "NEW" } }) : 0,
    canSeeSubmissions ? db.formSubmission.count({ where: { status: "NEW" } }) : 0,
  ]);

  return (
    <div className="adm-shell">
      <aside className="adm-sidebar">
        <Link href="/admin/" className="adm-brand">SSA Soft</Link>
        <nav aria-label="Dashboard">
          {BLOG_ROLES.includes(user.role) && (
            <div className="adm-nav-group">
              <span>Blog</span>
              <Link href="/admin/posts/">All Posts</Link>
              <Link href="/admin/posts/new/">Add New Post</Link>
              {BLOG_MANAGER_ROLES.includes(user.role) && <Link href="/admin/categories/">Categories</Link>}
            </div>
          )}
          {CASE_STUDY_ROLES.includes(user.role) && (
            <div className="adm-nav-group">
              <span>Case Studies</span>
              <Link href="/admin/case-studies/">All Case Studies</Link>
              <Link href="/admin/case-studies/new/">Add New Case Study</Link>
            </div>
          )}
          {isHr && (
            <div className="adm-nav-group">
              <span>Jobs</span>
              <Link href="/admin/jobs/">All Jobs</Link>
              <Link href="/admin/jobs/new/">Add New Job</Link>
              <Link href="/admin/applications/">
                Applications{newApplications > 0 && <b className="adm-nav-count" aria-label={`${newApplications} new`}>{newApplications}</b>}
              </Link>
            </div>
          )}
          {canSeeSubmissions && (
            <div className="adm-nav-group">
              <span>Forms</span>
              <Link href="/admin/submissions/">
                Submissions{newSubmissions > 0 && <b className="adm-nav-count" aria-label={`${newSubmissions} new`}>{newSubmissions}</b>}
              </Link>
              <Link href="/admin/submissions/?form=NEWSLETTER">Newsletter Sign-ups</Link>
            </div>
          )}
          {USER_ADMIN_ROLES.includes(user.role) && (
            <div className="adm-nav-group">
              <span>Users</span>
              <Link href="/admin/users/">All Users</Link>
              <Link href="/admin/users/new/">Add New User</Link>
            </div>
          )}
          <div className="adm-nav-group">
            <span>Account</span>
            <Link href="/admin/account/">My account</Link>
          </div>
        </nav>
      </aside>
      <div className="adm-content">
        <header className="adm-topbar">
          <Link href="/" target="_blank" rel="noopener">View site ↗</Link>
          <div className="adm-user">
            <Link href="/admin/account/" className="adm-user-link">{user.name} · {ROLE_LABEL[user.role]}</Link>
            <form action={logout}><button className="adm-link">Sign out</button></form>
          </div>
        </header>
        <main className="adm-main">{children}</main>
      </div>
    </div>
  );
}

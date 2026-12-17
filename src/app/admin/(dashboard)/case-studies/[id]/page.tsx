import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDY_ROLES, requirePageUser } from "@/lib/authz";
import TrashActions from "@/components/admin/TrashActions";
import { caseStudyPath } from "@/lib/case-studies/data";
import CaseStudyForm from "../CaseStudyForm";
import { deleteCaseStudy, restoreCaseStudy } from "../actions";
import { loadCaseStudy, loadIndustries } from "../formData";

export const metadata: Metadata = { title: "Edit Case Study" };

export default async function EditCaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePageUser(CASE_STUDY_ROLES);
  const { id } = await params;
  const cs = await loadCaseStudy(id);
  if (!cs) notFound();

  if (cs.trashed) {
    return (
      <>
        <div className="adm-page-head"><h1 className="adm-h1">{cs.values.title}</h1></div>
        <div className="adm-notice">
          <p>This case study is in the Trash, so it can&apos;t be edited and isn&apos;t shown on the site. Restore it to edit it again.</p>
          <TrashActions id={cs.values.id!} noun="case study" trashed variant="buttons" onRestore={restoreCaseStudy} onDelete={deleteCaseStudy}
            redirectTo={{ delete: "/admin/case-studies/?status=TRASH" }} />
        </div>
        <p><Link href="/admin/case-studies/?status=TRASH">← Back to the Trash</Link></p>
      </>
    );
  }

  const industries = await loadIndustries();
  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">Edit Case Study</h1>
        <Link className="adm-btn" href="/admin/case-studies/new/">Add New</Link>
      </div>
      <CaseStudyForm key={cs.values.id} initial={cs.values} industries={industries} publicPath={caseStudyPath(cs.values.slug)} />
    </>
  );
}

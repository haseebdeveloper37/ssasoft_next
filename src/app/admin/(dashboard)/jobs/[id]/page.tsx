import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HR_ROLES, requirePageUser } from "@/lib/authz";
import TrashActions from "@/components/admin/TrashActions";
import JobForm from "../JobForm";
import { deleteJob, restoreJob } from "../actions";
import { loadJob } from "../formData";

export const metadata: Metadata = { title: "Edit Job" };

export default async function EditJobPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePageUser(HR_ROLES);
  const { id } = await params;
  const job = await loadJob(id);
  if (!job) notFound();
  if (job.trashed) {
    return (
      <>
        <div className="adm-page-head"><h1 className="adm-h1">{job.values.title}</h1></div>
        <div className="adm-notice">
          <p>This job is in the Trash, so it can&apos;t be edited, isn&apos;t shown on the careers page and doesn&apos;t accept applications. Restore it to edit it again.</p>
          <TrashActions
            id={job.values.id!} noun="job" trashed variant="buttons"
            onRestore={restoreJob} onDelete={deleteJob}
            deleteBlockedReason={job.applicationCount > 0 ? `It has ${job.applicationCount} application(s), so it can't be permanently deleted.` : undefined}
            redirectTo={{ delete: "/admin/jobs/?status=TRASH" }}
          />
        </div>
        <p><Link href="/admin/jobs/?status=TRASH">← Back to the Trash</Link></p>
      </>
    );
  }
  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">Edit Job</h1>
        <Link className="adm-btn" href="/admin/jobs/new/">Add New</Link>
      </div>
      <JobForm key={job.values.id} initial={job.values} applicationCount={job.applicationCount} />
    </>
  );
}

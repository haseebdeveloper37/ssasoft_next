import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HR_ROLES, requirePageUser } from "@/lib/authz";
import JobForm from "../JobForm";
import { loadJob } from "../formData";

export const metadata: Metadata = { title: "Edit Job" };

export default async function EditJobPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePageUser(HR_ROLES);
  const { id } = await params;
  const job = await loadJob(id);
  if (!job) notFound();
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

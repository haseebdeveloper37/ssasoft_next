import type { Metadata } from "next";
import { HR_ROLES, requirePageUser } from "@/lib/authz";
import JobForm from "../JobForm";
import { emptyJob } from "../formData";

export const metadata: Metadata = { title: "Add New Job" };

export default async function NewJobPage() {
  await requirePageUser(HR_ROLES);
  return (
    <>
      <h1 className="adm-h1">Add New Job</h1>
      <JobForm initial={emptyJob} applicationCount={0} />
    </>
  );
}

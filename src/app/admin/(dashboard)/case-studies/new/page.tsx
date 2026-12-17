import type { Metadata } from "next";
import { CASE_STUDY_ROLES, requirePageUser } from "@/lib/authz";
import { caseStudyPath } from "@/lib/case-studies/data";
import CaseStudyForm from "../CaseStudyForm";
import { emptyCaseStudy, loadIndustries } from "../formData";

export const metadata: Metadata = { title: "Add New Case Study" };

export default async function NewCaseStudyPage() {
  await requirePageUser(CASE_STUDY_ROLES);
  const industries = await loadIndustries();
  return (
    <>
      <div className="adm-page-head"><h1 className="adm-h1">Add New Case Study</h1></div>
      <CaseStudyForm initial={emptyCaseStudy()} industries={industries} publicPath={caseStudyPath("your-case-study")} />
    </>
  );
}

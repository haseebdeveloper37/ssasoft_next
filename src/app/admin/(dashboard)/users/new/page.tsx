import type { Metadata } from "next";
import { requirePageUser, USER_ADMIN_ROLES } from "@/lib/authz";
import { ROLES } from "@/lib/roles";
import UserForm from "../UserForm";

export const metadata: Metadata = { title: "Add New User" };

export default async function NewUserPage() {
  await requirePageUser(USER_ADMIN_ROLES);
  return (
    <>
      <h1 className="adm-h1">Add New User</h1>
      <div className="adm-narrow">
        <UserForm mode="create" roles={ROLES} />
      </div>
    </>
  );
}

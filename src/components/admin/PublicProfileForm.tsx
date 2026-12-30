"use client";

import { useActionState, useRef, useState } from "react";
import { savePublicProfile, type ProfileState } from "@/app/admin/(dashboard)/account/profileActions";
import { IMAGE_LIMIT_LABEL } from "@/lib/upload-limits";
import { authorPath } from "@/lib/blog";
import { uploadImage } from "./uploadImage";

export type PublicProfile = {
  userId: string;
  name: string;
  /** null until the profile has been saved once. */
  slug: string | null;
  jobTitle: string;
  bio: string;
  about: string;
  highlights: string;
  expertise: string;
  qualifications: string;
  education: string;
  linkedinUrl: string;
  avatar: { id: string; url: string } | null;
};

type TextField = Exclude<keyof PublicProfile, "userId" | "name" | "slug" | "avatar">;

/** Everything shown in blog bylines ("Written by" / "Reviewed by") and on the public author page. */
export default function PublicProfileForm({ profile, self }: { profile: PublicProfile; self: boolean }) {
  const [state, action, pending] = useActionState<ProfileState, FormData>(savePublicProfile, {});
  const [avatar, setAvatar] = useState(profile.avatar);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const fe = state.fieldErrors ?? {};
  // Controlled, because React clears uncontrolled fields after a form action, even when it returns an error.
  const [values, setValues] = useState(profile);
  const field = (name: TextField) => ({
    name,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = e.target;
      setValues((v) => ({ ...v, [name]: value }));
    },
    className: fe[name] ? "is-invalid" : "",
  });
  const error = (name: TextField) => fe[name] && <p className="adm-field-error">{fe[name]}</p>;

  async function onPick(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    try {
      const media = await uploadImage(file, `${profile.name}`);
      setAvatar({ id: media.id, url: media.url });
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const initials = profile.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <form action={action} className="adm-box">
      <h2>Public profile</h2>
      <p className="adm-muted">
        Shown on blog posts {self ? "you write or review" : "this person writes or reviews"}, under “Written by” and “Reviewed by”, and on
        {self ? " your" : " their"} author page. Empty fields are left out.
        {profile.slug && <> <a href={authorPath(profile.slug)} target="_blank" rel="noopener">View author page ↗</a></>}
      </p>
      <input type="hidden" name="userId" value={profile.userId} />
      <input type="hidden" name="avatarId" value={avatar?.id ?? ""} />

      <div className="adm-avatar-row">
        <span className="adm-avatar" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- small admin preview */}
          {avatar ? <img src={avatar.url} alt="" /> : initials}
        </span>
        <div>
          <button type="button" className="adm-btn" disabled={uploading} onClick={() => fileRef.current?.click()}>
            {uploading ? "Uploading…" : avatar ? "Change photo" : "Upload photo"}
          </button>
          {avatar && <button type="button" className="adm-link-danger" onClick={() => setAvatar(null)}>Remove photo</button>}
          <p className="adm-muted">Square image works best. JPG, PNG or WebP, max {IMAGE_LIMIT_LABEL}.</p>
          {uploadError && <p className="adm-field-error" role="alert">{uploadError}</p>}
        </div>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={(e) => onPick(e.target.files?.[0])} />
      </div>

      <label>Designation
        <input {...field("jobTitle")} maxLength={150} placeholder="e.g. Content Writer" />
        {error("jobTitle")}
        <span className="adm-muted">Shown as “Content Writer, SSA Soft”.</span>
      </label>
      <label>Short bio (optional)
        <textarea {...field("bio")} rows={3} maxLength={1000} />
        {error("bio")}
        <span className="adm-muted">Two or three sentences at the top of the author page. Also used as its search description.</span>
      </label>
      <label>LinkedIn profile (optional)
        <input {...field("linkedinUrl")} type="url" maxLength={300} placeholder="https://www.linkedin.com/in/your-name/" />
        {error("linkedinUrl")}
      </label>
      <label>Highlights (optional)
        <textarea {...field("highlights")} rows={3} maxLength={500} placeholder={"PMP certified\n12 years in project management"} />
        {error("highlights")}
        <span className="adm-muted">Short facts shown as badges under the bio. One per line.</span>
      </label>
      <label>About (optional)
        <textarea {...field("about")} rows={9} maxLength={5000} />
        {error("about")}
        <span className="adm-muted">The longer introduction. Leave a blank line between paragraphs.</span>
      </label>
      <label>Expertise (optional)
        <textarea {...field("expertise")} rows={5} maxLength={2000} placeholder={"Agile sprint planning\nBusiness analysis"} />
        {error("expertise")}
        <span className="adm-muted">One per line.</span>
      </label>
      <label>Experience and qualifications (optional)
        <textarea {...field("qualifications")} rows={4} maxLength={2000} placeholder={"**12 years** in project management\n**PMP** certified"} />
        {error("qualifications")}
        <span className="adm-muted">One per line. Put ** around words to make them bold.</span>
      </label>
      <label>Education (optional)
        <input {...field("education")} maxLength={300} placeholder="e.g. MS Project Management" />
        {error("education")}
      </label>

      <button className="adm-btn adm-btn-primary" disabled={pending || uploading}>{pending ? "Saving…" : "Save public profile"}</button>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      {state.ok && <p className="adm-ok" role="status">{state.ok}</p>}
    </form>
  );
}

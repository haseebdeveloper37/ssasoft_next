"use client";

import { useActionState, useRef, useState } from "react";
import { savePublicProfile, type ProfileState } from "@/app/admin/(dashboard)/account/profileActions";
import { IMAGE_LIMIT_LABEL } from "@/lib/upload-limits";
import { uploadImage } from "./uploadImage";

export type PublicProfile = {
  userId: string;
  name: string;
  jobTitle: string;
  bio: string;
  avatar: { id: string; url: string } | null;
};

/** Designation, bio and photo shown in blog bylines ("Written by" / "Reviewed by"). */
export default function PublicProfileForm({ profile, self }: { profile: PublicProfile; self: boolean }) {
  const [state, action, pending] = useActionState<ProfileState, FormData>(savePublicProfile, {});
  const [avatar, setAvatar] = useState(profile.avatar);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const fe = state.fieldErrors ?? {};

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
        Shown on blog posts {self ? "you write or review" : "this person writes or reviews"}, under “Written by” and “Reviewed by”.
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
        <input name="jobTitle" maxLength={150} defaultValue={profile.jobTitle} placeholder="e.g. Content Writer" className={fe.jobTitle ? "is-invalid" : ""} />
        {fe.jobTitle && <p className="adm-field-error">{fe.jobTitle}</p>}
        <span className="adm-muted">Shown as “Content Writer, SSA Soft”.</span>
      </label>
      <label>Short bio (optional)
        <textarea name="bio" rows={3} maxLength={1000} defaultValue={profile.bio} className={fe.bio ? "is-invalid" : ""} />
        {fe.bio && <p className="adm-field-error">{fe.bio}</p>}
      </label>

      <button className="adm-btn adm-btn-primary" disabled={pending || uploading}>{pending ? "Saving…" : "Save public profile"}</button>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      {state.ok && <p className="adm-ok" role="status">{state.ok}</p>}
    </form>
  );
}

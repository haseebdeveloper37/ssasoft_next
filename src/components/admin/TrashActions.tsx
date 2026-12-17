"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

type Result = { ok: true } | { ok: false; error: string };
type Action = (id: string) => Promise<Result>;

type Props = {
  id: string;
  /** "post" or "job", used in the confirm text. */
  noun: string;
  /** Not trashed: offers "Move to Trash". Trashed: offers "Restore" and "Delete permanently". */
  trashed: boolean;
  onTrash?: Action;
  onRestore?: Action;
  onDelete?: Action;
  /** Shown instead of the delete button when the item may not be permanently deleted. */
  deleteBlockedReason?: string;
  /** Where to go after the action; defaults to refreshing the current page. */
  redirectTo?: { trash?: string; restore?: string; delete?: string };
  /** "links" for table rows, "buttons" for the edit page. */
  variant?: "links" | "buttons";
};

/** Trash / Restore / Delete permanently controls, shared by the posts and jobs screens. */
export default function TrashActions({ id, noun, trashed, onTrash, onRestore, onDelete, deleteBlockedReason, redirectTo, variant = "links" }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const run = (action: Action | undefined, after?: string, confirmText?: string) => {
    if (!action || (confirmText && !window.confirm(confirmText))) return;
    setError(null);
    startTransition(async () => {
      const res = await action(id);
      if (!res.ok) return setError(res.error);
      if (after) router.replace(after);
      else router.refresh();
    });
  };

  const link = variant === "links";
  const cls = (danger?: boolean) => (link ? (danger ? "adm-link-danger" : "adm-link") : `adm-btn${danger ? " adm-btn-danger" : ""}`);

  return (
    <span className={link ? "adm-row-actions" : "adm-row"}>
      {!trashed && onTrash && (
        <button type="button" className={cls(true)} disabled={pending} onClick={() => run(onTrash, redirectTo?.trash)}>
          Move to Trash
        </button>
      )}
      {trashed && onRestore && (
        <button type="button" className={cls()} disabled={pending} onClick={() => run(onRestore, redirectTo?.restore)}>
          Restore
        </button>
      )}
      {trashed && onDelete && (deleteBlockedReason ? (
        <span className="adm-muted">{deleteBlockedReason}</span>
      ) : (
        <button type="button" className={cls(true)} disabled={pending}
          onClick={() => run(onDelete, redirectTo?.delete, `Delete this ${noun} permanently? This can't be undone.`)}>
          Delete permanently
        </button>
      ))}
      {error && <span className="adm-field-error" role="alert">{error}</span>}
    </span>
  );
}

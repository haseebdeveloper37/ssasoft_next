import "server-only";
import { sendMail } from "@/lib/mailer";
import { passwordLink } from "@/lib/passwords";
import { ROLE_LABEL } from "@/lib/roles";
import type { Role } from "@prisma/client";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const button = (href: string, label: string) =>
  `<p style="margin:24px 0"><a href="${href}" style="background:#2271b1;color:#fff;padding:10px 18px;border-radius:4px;text-decoration:none;display:inline-block">${label}</a></p>`;

const wrap = (body: string) => `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#222;max-width:560px">${body}</div>`;

export function sendPasswordResetEmail(user: { name: string; email: string }, token: string) {
  const link = passwordLink(token);
  return sendMail({
    to: user.email,
    subject: "Reset your SSA Soft dashboard password",
    text: `Hi ${user.name},\n\nSomeone (hopefully you) asked to reset the password for your SSA Soft dashboard account.\n\nChoose a new password here (the link works once and expires in 1 hour):\n${link}\n\nIf you didn't ask for this, ignore this email; your password stays the same.\n\nSSA Soft`,
    html: wrap(
      `<p>Hi ${esc(user.name)},</p><p>Someone (hopefully you) asked to reset the password for your SSA Soft dashboard account.</p>` +
        button(link, "Choose a new password") +
        `<p style="color:#646970">The link works once and expires in 1 hour. If you didn't ask for this, ignore this email; your password stays the same.</p>`,
    ),
  });
}

export function sendInviteEmail(user: { name: string; email: string; role: Role }, token: string, invitedBy: string) {
  const link = passwordLink(token);
  const role = ROLE_LABEL[user.role];
  return sendMail({
    to: user.email,
    subject: "You've been invited to the SSA Soft dashboard",
    text: `Hi ${user.name},\n\n${invitedBy} has created an SSA Soft dashboard account for you (role: ${role}).\n\nSet your password here (the link expires in 7 days):\n${link}\n\nYou'll sign in with this email address: ${user.email}\n\nSSA Soft`,
    html: wrap(
      `<p>Hi ${esc(user.name)},</p><p>${esc(invitedBy)} has created an SSA Soft dashboard account for you with the <strong>${role}</strong> role.</p>` +
        button(link, "Set your password") +
        `<p style="color:#646970">You'll sign in with <strong>${esc(user.email)}</strong>. The link expires in 7 days.</p>`,
    ),
  });
}

export function sendLoginCodeEmail(user: { name: string; email: string }, code: string, minutes: number) {
  const spaced = `${code.slice(0, 3)} ${code.slice(3)}`;
  return sendMail({
    to: user.email,
    subject: `${code} is your SSA Soft dashboard sign-in code`,
    text: `Hi ${user.name},\n\nYour SSA Soft dashboard sign-in code is:\n\n${spaced}\n\nIt expires in ${minutes} minutes and works once.\n\nIf you didn't just try to sign in, someone else knows your password: change it straight away from Account in the dashboard, or with "Forgot your password?" on the sign-in page.\n\nSSA Soft`,
    html: wrap(
      `<p>Hi ${esc(user.name)},</p><p>Your SSA Soft dashboard sign-in code is:</p>` +
        `<p style="margin:20px 0;font-size:28px;font-weight:bold;letter-spacing:6px;font-family:Consolas,Menlo,monospace">${spaced}</p>` +
        `<p style="color:#646970">It expires in ${minutes} minutes and works once.</p>` +
        `<p style="color:#646970">If you didn't just try to sign in, someone else knows your password: change it straight away from <strong>Account</strong> in the dashboard, or with <strong>Forgot your password?</strong> on the sign-in page.</p>`,
    ),
  });
}

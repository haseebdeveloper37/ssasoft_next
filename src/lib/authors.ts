import "server-only";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { slugify } from "@/lib/slug";

type Tx = Prisma.TransactionClient;

/** A free author slug based on `base` ("jane-doe", "jane-doe-2", ...). */
async function uniqueAuthorSlug(tx: Tx, base: string) {
  const root = (slugify(base) || "author").slice(0, 190);
  let slug = root;
  for (let i = 2; await tx.author.findFirst({ where: { slug }, select: { id: true } }); i++) slug = `${root}-${i}`;
  return slug;
}

/**
 * The public profile (Author) of a dashboard user, created on first use. It holds what the site shows
 * in bylines: name, designation, photo and bio.
 */
export async function authorForUser(tx: Tx, user: { id: string; name?: string | null; email?: string | null }) {
  const existing = await tx.author.findUnique({ where: { userId: user.id } });
  if (existing) return existing;
  const name = user.name || user.email || "Author";
  return tx.author.create({ data: { userId: user.id, name, slug: await uniqueAuthorSlug(tx, name) } });
}

/** Values for the admin "Public profile" form (empty when the user has no profile yet). */
export async function loadPublicProfile(user: { id: string; name: string }) {
  const author = await db.author.findUnique({
    where: { userId: user.id },
    select: {
      slug: true, jobTitle: true, bio: true, about: true, highlights: true, expertise: true, qualifications: true,
      education: true, linkedinUrl: true, avatar: { select: { id: true, url: true } },
    },
  });
  return {
    userId: user.id,
    name: user.name,
    slug: author?.slug ?? null,
    jobTitle: author?.jobTitle ?? "",
    bio: author?.bio ?? "",
    about: author?.about ?? "",
    highlights: author?.highlights ?? "",
    expertise: author?.expertise ?? "",
    qualifications: author?.qualifications ?? "",
    education: author?.education ?? "",
    linkedinUrl: author?.linkedinUrl ?? "",
    avatar: author?.avatar ?? null,
  };
}

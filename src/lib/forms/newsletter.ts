import { z } from "zod";

/** Blog newsletter sign-up, shared by the form (browser) and /api/newsletter (server). */
export const newsletterSchema = z.object({
  email: z
    .string({ error: "Please enter your email address." })
    .trim()
    .toLowerCase()
    .min(1, "Please enter your email address.")
    .max(254, "Please enter a valid email address.")
    .email("Please enter a valid email address."),
  /** Honeypot: must stay empty. */
  website: z.string().max(0).optional().default(""),
});

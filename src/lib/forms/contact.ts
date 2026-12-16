import { z } from "zod";

export const NAME_MAX = 60;
export const PHONE_MIN = 7;
export const PHONE_MAX = 20;
export const MESSAGE_MAX = 250;

export const HAS_DIGIT = /\p{N}/u;
export const HAS_LETTER = /\p{L}/u;
const PHONE_CHARS = /^[+()\d\s.-]+$/;

/** One schema for every enquiry form: the browser checks it before sending, and the API checks it again. */
export const contactSchema = z.object({
  source: z.enum(["home-hero", "contact-page", "home-v1-contact"]),
  name: z
    .string({ required_error: "Please enter your full name." })
    .trim()
    .min(2, "Your name must be at least 2 characters.")
    .max(NAME_MAX, `Your name can be at most ${NAME_MAX} characters.`)
    .refine((v) => !HAS_DIGIT.test(v), "Your name can't contain numbers."),
  email: z
    .string({ required_error: "Please enter your email address." })
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Your email address is too long.")
    .email("Please enter a valid email address."),
  phone: z
    .string({ required_error: "Please enter your phone number." })
    .trim()
    .min(PHONE_MIN, `Your phone number must be at least ${PHONE_MIN} characters.`)
    .max(PHONE_MAX, `Your phone number can be at most ${PHONE_MAX} characters.`)
    .refine((v) => !HAS_LETTER.test(v), "Your phone number can't contain letters.")
    .refine((v) => PHONE_CHARS.test(v), "Use only digits, spaces and + ( ) - . in your phone number."),
  company: z.string().trim().max(200).optional().default(""),
  service: z.string({ required_error: "Please choose a service." }).trim().min(1, "Please choose a service.").max(100),
  message: z
    .string({ required_error: "Please tell us about your project." })
    .trim()
    .min(2, "Please tell us about your project.")
    .max(MESSAGE_MAX, `Project details can be at most ${MESSAGE_MAX} characters.`),
  /** Honeypot — real visitors never fill this hidden field. */
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** The fields a visitor fills in (and that can show an error message). */
export type ContactField = "name" | "email" | "phone" | "service" | "message";

export type ContactResponse =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

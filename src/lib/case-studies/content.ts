import { z } from "zod";

/**
 * The sections of a case study page, stored as one JSON document in case_studies.content.
 *
 * This file is the single source of truth: the dashboard form edits this shape, the save action
 * validates it with `caseStudyContentSchema`, and src/app/case-studies/[slug]/page.tsx renders it.
 * Every text field is plain text (React escapes it), so no HTML sanitising is needed. Paragraphs are
 * separated by a blank line. To add a field: add it here with a default, then to the form and the page.
 */

const text = (max: number) => z.string().trim().max(max).default("");
const SAFE_URL = /^(\/(?!\/)[^\s"'<>]*|https?:\/\/[^\s"'<>]+|mailto:[^\s"'<>]+|tel:[^\s"'<>]+|#[\w-]*)$/i;
const url = z.string().trim().max(2048).refine((v) => v === "" || SAFE_URL.test(v), "Use a link starting with /, https://, mailto: or tel:").default("");
/** Images come from the media library (/uploads/...), the site's own /images/ folder, or https. */
const SAFE_IMG = /^(\/uploads\/[\w/.-]+|\/images\/[\w/.-]+|https:\/\/[^\s"'<>]+)$/i;

export const imageSchema = z.object({
  url: z.string().trim().max(2048).regex(SAFE_IMG, "Upload the image again."),
  alt: text(500),
  width: z.number().int().positive().nullable().default(null),
  height: z.number().int().positive().nullable().default(null),
});
export type CsImage = z.infer<typeof imageSchema>;

const card = z.object({ title: text(200), text: text(1000) });
const list = <T extends z.ZodTypeAny>(item: T, max: number) => z.array(item).max(max).default([]);
/** Common to every optional section: a switch to hide it, the small label above the heading, the heading and an intro. */
const section = { show: z.boolean().default(true), eyebrow: text(80), heading: text(200), intro: text(2000) };

export const caseStudyContentSchema = z.object({
  hero: z.object({
    eyebrow: text(120), // "Nonprofit Software Development Case Study"
    headline: text(255), // the H1; falls back to the case study title
    intro: text(1000),
    ctaLabel: text(60),
    ctaUrl: url,
    tags: list(text(80), 8),
    image: imageSchema.nullable().default(null),
    /** The small card overlapping the hero image ("Giving, connected."). Hidden when it has no title. */
    card: z.object({
      eyebrow: text(60),
      title: text(120),
      items: list(text(120), 6),
      footnotes: list(text(120), 4),
    }).prefault({}),
  }).prefault({}),

  glimpse: z.object({ ...section, facts: list(z.object({ label: text(60), value: text(200) }), 12) }).prefault({}),

  overview: z.object({
    ...section,
    body: text(6000), // paragraphs separated by a blank line
    /** "How the business model works" diagram: sources → hub → outcome. Hidden when the hub has no title. */
    diagram: z.object({
      eyebrow: text(80),
      sources: list(card, 3),
      sourceLabels: list(text(60), 3), // label under each source's arrow
      hub: card.prefault({}),
      hubLabel: text(60),
      outcome: card.prefault({}),
    }).prefault({}),
  }).prefault({}),

  /** Each challenge also carries its solution, so the challenge → solution table can't drift out of step. */
  challenges: z.object({
    ...section,
    items: list(z.object({
      title: text(200),
      text: text(1000),
      shortLabel: text(80), // left column of the solution table; falls back to the title
      solutionTitle: text(200),
      solutionText: text(1000),
    }), 20),
  }).prefault({}),

  solution: z.object({
    ...section,
    linkLabel: text(120),
    linkUrl: url,
    challengeColumn: text(60),
    solutionColumn: text(60),
  }).prefault({}),

  features: z.object({ ...section, items: list(card, 24) }).prefault({}),

  tech: z.object({ ...section, items: list(z.object({ name: text(80), logo: z.string().trim().max(2048).refine((v) => v === "" || SAFE_IMG.test(v), "Pick or upload the logo again.").default("") }), 24) }).prefault({}),

  results: z.object({ ...section, items: list(card, 24), images: list(imageSchema, 12) }).prefault({}),

  comparison: z.object({
    ...section,
    beforeLabel: text(80),
    afterLabel: text(80),
    rows: list(z.object({ before: text(300), after: text(300) }), 20),
  }).prefault({}),

  cta: z.object({ ...section, text: text(1000) }).prefault({}),
});

export type CaseStudyContent = z.infer<typeof caseStudyContentSchema>;

/** A complete, empty document with the usual labels filled in, for "Add New Case Study". */
export function emptyContent(): CaseStudyContent {
  const c = caseStudyContentSchema.parse({});
  c.hero.ctaLabel = "Discuss a Similar Project";
  c.hero.ctaUrl = "/contact-us/";
  c.glimpse.eyebrow = "Project at a glance";
  c.glimpse.heading = "Project Glimpse";
  c.glimpse.facts = ["Client", "Industry", "Product Type", "User Roles", "Integrations", "Cloud Platform"].map((label) => ({ label, value: "" }));
  c.overview.eyebrow = "Project overview";
  c.overview.diagram.eyebrow = "How the business model works";
  c.challenges.eyebrow = "Business challenges";
  c.solution.eyebrow = "Our solution";
  c.solution.challengeColumn = "Business challenge";
  c.solution.solutionColumn = "SSA Soft solution";
  c.features.eyebrow = "Platform capabilities";
  c.tech.eyebrow = "Technology stack";
  c.results.eyebrow = "Results & impact";
  c.comparison.eyebrow = "Before and after comparison";
  c.comparison.beforeLabel = "Previous Environment";
  c.comparison.afterLabel = "New Solution";
  c.cta.eyebrow = "Let's build something meaningful";
  c.cta.heading = "Ready to Transform Your Business Operations with Custom Software?";
  return c;
}

/** Reads stored content leniently: unknown or missing fields get their defaults instead of breaking the page. */
export function readContent(raw: unknown): CaseStudyContent {
  const parsed = caseStudyContentSchema.safeParse(raw ?? {});
  return parsed.success ? parsed.data : caseStudyContentSchema.parse({});
}

/** Splits plain text into paragraphs on blank lines. */
export const paragraphs = (s: string) => s.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/** Logos already in /public/images/tech, offered as a dropdown in the dashboard. */
export const TECH_LOGOS: { name: string; logo: string }[] = [
  ["Angular", "angular.svg"], ["React", "react.png"], ["Vue.js", "vuejs.jpg"], ["Node.js", "nodejs.png"], ["NestJS", "nestjs.png"],
  ["Laravel", "laravel.png"], ["PHP", "php.png"], ["Python", "python.png"], ["Django", "django.svg"], ["Ruby on Rails", "rails.svg"],
  ["Java", "java.png"], ["Kotlin", "kotlin.png"], ["Swift", "swift.png"], ["Android", "android.png"], ["Apple / iOS", "apple.png"],
  ["React Native", "react-native.jpg"], ["Unity", "unity.png"], ["Microsoft SQL Server", "sql-server.svg"], ["Microsoft Azure", "azure.svg"],
  ["AWS", "aws.png"], ["DigitalOcean", "digitalocean.png"], ["Docker", "docker.png"], ["Kubernetes", "kubernetes.png"], ["Stripe", "stripe.svg"],
  ["Salesforce", "salesforce.svg"], ["Shopify", "shopify.png"], ["WordPress", "wordpress.png"], ["OpenAI", "openai.webp"], ["Gemini", "gemini.jpg"],
  ["LangChain", "langchain.png"], ["Figma", "figma.png"], ["GitHub", "github.png"], ["Jira", "jira.png"],
].map(([name, file]) => ({ name, logo: `/images/tech/${file}` }));

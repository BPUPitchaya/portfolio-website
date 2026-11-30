import { z } from 'zod';

/**
 * Shared with content.config.ts. Pulled into its own file so it can be
 * imported by a plain Vitest test without dragging in the Astro runtime.
 */
export const projectSchema = z.object({
  /** Project name as shown in nav, cards and page titles. */
  title: z.string(),
  /** One-line description used on cards and meta descriptions. */
  summary: z.string(),
  /** Short tech tags rendered as pills. Keep these to 5-7 per project. */
  tags: z.array(z.string()),
  /** Public source repository. */
  github: z.string().url(),
  /** Deployed instance, when one exists. */
  demo: z.string().url().optional(),
  /** Sort key for the homepage: lower numbers come first. */
  order: z.number(),
  /** Exactly one project is the lead card on the homepage. */
  featured: z.boolean().default(false),
  /** Honest one-word-ish status, e.g. "Live", "Early-stage". */
  status: z.string().optional(),
});

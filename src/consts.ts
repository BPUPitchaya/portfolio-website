/**
 * Site-wide constants.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * TODO (you): every placeholder you need to fill in lives in this one file.
 *   1. `name`      — your full name, exactly as you want it displayed.
 *   2. `email`     — replace `your.email@example.com` with your real address.
 *   3. `linkedin`  — replace `yourname` with your real LinkedIn vanity URL.
 *   4. `location`  — set it or delete it (it is rendered only if non-empty).
 *   5. Drop your real CV at `public/resume.pdf` so the download link works.
 *   6. Set `site` in `astro.config.mjs` to your deployed URL.
 * Nothing else in the codebase hardcodes your details.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const SITE = {
  name: 'Pitchaya Utaisincharoen',
  title: 'Software Engineer',
  /** Shown under the hero. Keep it to one or two lines. */
  tagline:
    'I build full-stack and mobile products that turn messy real-world data into a single thing a person can act on.',
  /** TODO: set or leave as an empty string to hide it. */
  location: '',
} as const;

export const CONTACT = {
  email: 'bpu.pitchaya@gmail.com',
  /** Real GitHub profile — already correct. */
  github: 'https://github.com/BPUPitchaya',
  githubHandle: 'BPUPitchaya',
  linkedin: 'https://www.linkedin.com/in/pitchaya-utaisincharoen',
  /** TODO: drop your actual resume PDF at `public/resume.pdf`. */
  resume: '/resume.pdf',
} as const;

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
] as const;

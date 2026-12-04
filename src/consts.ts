/**
 * Site-wide constants. Nothing else in the codebase hardcodes these details.
 */
export const SITE = {
  name: 'Pitchaya Utaisincharoen',
  title: 'Software Engineer',
  /** Shown under the hero. Keep it to one or two lines. */
  tagline:
    'I build full-stack and mobile products that turn messy real-world data into a single thing a person can act on.',
  /** Rendered only if non-empty. */
  location: '',
} as const;

export const CONTACT = {
  email: 'bpu.pitchaya@gmail.com',
  github: 'https://github.com/BPUPitchaya',
  githubHandle: 'BPUPitchaya',
  linkedin: 'https://www.linkedin.com/in/pitchaya-utaisincharoen',
  resume: '/resume.pdf',
} as const;

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
] as const;

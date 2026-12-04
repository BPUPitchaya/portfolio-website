import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { beforeAll, describe, expect, it } from 'vitest';
import { projectSchema } from '../content.schema';

/**
 * Renders the real production build rather than going through Astro's
 * experimental container API: that API runs with content-layer sync
 * disabled (astro/config's getViteConfig passes `sync: false` to Vite),
 * so `getCollection` inside a component never resolves data in a plain
 * Vitest run. Building once here and reading the output is slower but
 * actually exercises getStaticPaths and real page output.
 */
const root = join(import.meta.dirname, '../..');
const distDir = join(root, 'dist');

const projectsDir = join(import.meta.dirname, '../content/projects');
const projects = readdirSync(projectsDir)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const raw = readFileSync(join(projectsDir, file), 'utf-8');
    const { data } = matter(raw);
    return { slug: file.replace(/\.md$/, ''), data: projectSchema.parse(data) };
  });

beforeAll(() => {
  execFileSync('npx', ['astro', 'build'], { cwd: root, stdio: 'inherit' });
}, 60_000);

function readDist(path: string) {
  return readFileSync(join(distDir, path), 'utf-8');
}

describe('built page output', () => {
  it('homepage shows the featured project', () => {
    const featured = projects.find((project) => project.data.featured);
    expect(featured).toBeDefined();

    const html = readDist('index.html');
    expect(html).toContain(featured!.data.title);
  });

  it('projects index lists every project', () => {
    const html = readDist('projects/index.html');
    for (const project of projects) {
      expect(html).toContain(project.data.title);
    }
  });

  it('every project slug builds a page with its title and github link', () => {
    for (const project of projects) {
      const html = readDist(`projects/${project.slug}/index.html`);
      expect(html).toContain(project.data.title);
      expect(html).toContain(project.data.github);
    }
  });
});

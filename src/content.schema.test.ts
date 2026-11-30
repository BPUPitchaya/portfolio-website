import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { projectSchema } from './content.schema';

const projectsDir = join(import.meta.dirname, 'content/projects');
const files = readdirSync(projectsDir).filter((file) => file.endsWith('.md'));

describe('project frontmatter', () => {
  it('finds at least one project', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)('%s matches the project schema', (file) => {
    const raw = readFileSync(join(projectsDir, file), 'utf-8');
    const { data } = matter(raw);
    const result = projectSchema.safeParse(data);
    expect(result.success, result.success ? undefined : JSON.stringify(result.error.issues)).toBe(
      true,
    );
  });

  it('has exactly one featured project', () => {
    const featuredCount = files.filter((file) => {
      const raw = readFileSync(join(projectsDir, file), 'utf-8');
      const { data } = matter(raw);
      return projectSchema.parse(data).featured === true;
    }).length;

    expect(featuredCount).toBe(1);
  });

  it('has unique order values', () => {
    const orders = files.map((file) => {
      const raw = readFileSync(join(projectsDir, file), 'utf-8');
      const { data } = matter(raw);
      return projectSchema.parse(data).order;
    });

    expect(new Set(orders).size).toBe(orders.length);
  });
});

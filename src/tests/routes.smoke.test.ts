import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { getCollection } from 'astro:content';
import { describe, expect, it } from 'vitest';
import Home from '../pages/index.astro';
import ProjectsIndex from '../pages/projects/index.astro';
import ProjectPage from '../pages/projects/[slug].astro';

describe('page rendering', () => {
  it('renders the homepage with the featured project', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Home);

    const projects = await getCollection('projects');
    const featured = projects.find((project) => project.data.featured);

    expect(featured).toBeDefined();
    expect(html).toContain(featured!.data.title);
  });

  it('renders the projects index with every project', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProjectsIndex);

    const projects = await getCollection('projects');
    for (const project of projects) {
      expect(html).toContain(project.data.title);
    }
  });

  it('renders a page for every project slug', async () => {
    const container = await AstroContainer.create();
    const projects = await getCollection('projects');

    for (const project of projects) {
      const html = await container.renderToString(ProjectPage, {
        props: { project },
        params: { slug: project.id },
      });

      expect(html).toContain(project.data.title);
      expect(html).toContain(project.data.github);
    }
  });
});

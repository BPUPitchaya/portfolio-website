#!/usr/bin/env node
// Regenerates public/og/<slug>.png for every project from its frontmatter.
// Run with `node scripts/generate-project-og-images.mjs` after editing a
// project's title, summary or status. Requires rsvg-convert on PATH.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import matter from 'gray-matter';

const PAPER = '#f9f9f6';
const INK = '#121214';
const INK_MUTED = '#53555b';
const ACCENT = '#5b7fdb';
const RULE = '#d9d9d3';

const root = join(import.meta.dirname, '..');
const projectsDir = join(root, 'src/content/projects');
const outDir = join(root, 'public/og');

function wrap(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function escapeXml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildSvg({ title, summary, status, slug }) {
  const summaryLines = wrap(summary, 72).slice(0, 2);
  const titleSize = title.length > 10 ? 76 : 92;

  const summaryTspans = summaryLines
    .map((line, i) => `<tspan x="80" dy="${i === 0 ? 0 : 40}">${escapeXml(line)}</tspan>`)
    .join('');

  const statusMarkup = status
    ? `<text x="80" y="250" font-family="monospace" font-size="26" fill="${ACCENT}">${escapeXml(status)}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}" />
  ${statusMarkup}
  <text x="80" y="340" font-family="monospace" font-weight="700" font-size="${titleSize}" fill="${INK}">${escapeXml(title)}</text>
  <text x="80" y="400" font-family="serif" font-size="28" fill="${INK_MUTED}">${summaryTspans}</text>
  <g stroke="${RULE}" stroke-width="2" fill="none">
    <path d="M80 500 L130 500 L145 470 L160 520 L175 485 L190 500 L240 500" />
  </g>
  <path d="M240 500 L1080 500" stroke="${ACCENT}" stroke-width="2" />
  <circle cx="1080" cy="500" r="5" fill="${ACCENT}" />
  <text x="80" y="550" font-family="monospace" font-size="22" fill="${INK_MUTED}">pitchaya-utaisincharoen.vercel.app/projects/${slug}</text>
</svg>`;
}

mkdirSync(outDir, { recursive: true });
const workDir = join(tmpdir(), 'og-gen');
mkdirSync(workDir, { recursive: true });

const files = readdirSync(projectsDir).filter((file) => file.endsWith('.md'));
for (const file of files) {
  const slug = file.replace(/\.md$/, '');
  const { data } = matter(readFileSync(join(projectsDir, file), 'utf-8'));
  const svg = buildSvg({
    title: data.title,
    summary: data.summary,
    status: data.status,
    slug,
  });

  const svgPath = join(workDir, `${slug}.svg`);
  writeFileSync(svgPath, svg);
  execFileSync('rsvg-convert', [
    '-w',
    '1200',
    '-h',
    '630',
    svgPath,
    '-o',
    join(outDir, `${slug}.png`),
  ]);
  console.log(`wrote public/og/${slug}.png`);
}

rmSync(workDir, { recursive: true, force: true });

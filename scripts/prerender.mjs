/* Writes the finished page into dist/index.html, so its words and pictures show before any script has run. */
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const { render } = await import('../dist/.server/server.js');
const page = readFileSync('dist/index.html', 'utf8');
const mark = '<div id="root"></div>';
if (!page.includes(mark)) throw new Error('dist/index.html has no empty root');
// The words and the first pictures come before the scripts
const later = page.replace(/<script type="module" crossorigin/, '$& fetchpriority="low"').replace(/<link rel="modulepreload"/g, '$& fetchpriority="low"');
// The styles are small enough to travel with the page, which saves a wait
const styled = later.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, href) => `<style>${readFileSync(`dist${href}`, 'utf8')}</style>`);
writeFileSync('dist/index.html', styled.replace(mark, () => `<div id="root">${render()}</div>`));
rmSync('dist/.server', { recursive: true });

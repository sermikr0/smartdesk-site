// Static build: renders one page per language into dist/. No dependencies.
import { mkdir, rm, readFile, writeFile, cp } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { page } from './src/template.mjs';
import { logoSvg } from './src/icons.mjs';
import en from './src/content/en.mjs';
import ru from './src/content/ru.mjs';
import uz from './src/content/uz.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = (...p) => path.join(root, 'src', ...p);
const dist = (...p) => path.join(root, 'dist', ...p);

const config = JSON.parse(await readFile(path.join(root, 'site.config.json'), 'utf8'));
const locales = [en, ru, uz];
const langs = locales.map(({ lang, path: p, name, short }) => ({ lang, path: p, name, short }));

const css = await readFile(src('styles.css'), 'utf8');
const js = await readFile(src('app.js'), 'utf8');
const ver = createHash('sha256').update(css).update(js).digest('hex').slice(0, 10);

await rm(dist(), { recursive: true, force: true });
await mkdir(dist('assets'), { recursive: true });
await cp(src('assets'), dist('assets'), { recursive: true });
await writeFile(dist('assets', 'styles.css'), css);
await writeFile(dist('assets', 'app.js'), js);
await writeFile(dist('assets', 'logo.svg'), logoSvg);

const year = new Date().getFullYear();
for (const t of locales) {
  const dir = dist(t.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), page(t, { langs, config, ver, year }));
}

const origin = (config.siteUrl || '').replace(/\/$/, '');
await writeFile(dist('robots.txt'), `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
if (origin) {
  const urls = langs.map((l) => `  <url><loc>${origin}${l.path}</loc></url>`).join('\n');
  await writeFile(dist('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
console.log(`Built ${locales.length} pages → dist/ (assets v=${ver})`);

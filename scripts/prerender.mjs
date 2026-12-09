// Build-time prerender: renders the React app to static HTML and writes it into
// dist/index.html, so search engines and link-preview bots see the full page
// without running JavaScript. Also writes robots.txt and sitemap.xml.
//
// Runs after `vite build` and `vite build --ssr` (see the "build" script in package.json).
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, SITE_URL } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const indexPath = path.join(dist, "index.html");
const template = await readFile(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error(`prerender: ${marker} not found in dist/index.html`);
}
const appHtml = render();
await writeFile(indexPath, template.replace(marker, `<div id="root">${appHtml}</div>`));

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
);

await rm(ssrDir, { recursive: true, force: true });
console.log(`prerender: wrote ${(appHtml.length / 1024).toFixed(1)} KB of HTML, robots.txt and sitemap.xml for ${SITE_URL}`);

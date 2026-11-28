import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { PAGES, SITE, headFor } from './seo.pages.js';

// Fills <!--seo--> in index.html with the "/" metadata, then after the build writes
// dist/<route>.html for every other route (served at /<route> via cleanUrls in vercel.json)
// and regenerates sitemap.xml, so each URL carries its own link preview and structured data.
function seoPages(){
  let outDir = 'dist';
  return {
    name: 'ssfe-seo-pages',
    configResolved(c){ outDir = path.resolve(c.root, c.build.outDir); },
    transformIndexHtml(html){ return html.replace('<!--seo-->', headFor(PAGES.find(p => p.path === '/'))); },
    closeBundle(){
      const indexFile = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;
      const base = fs.readFileSync(indexFile, 'utf8');
      const home = headFor(PAGES.find(p => p.path === '/'));
      if (!base.includes(home)) throw new Error('seo: home metadata not found in built index.html');
      for (const page of PAGES) {
        if (page.path === '/') continue;
        fs.writeFileSync(path.join(outDir, `${page.path.slice(1)}.html`), base.replace(home, headFor(page)));
      }
      const today = new Date().toISOString().slice(0, 10);
      const urls = PAGES.map(p => `  <url>
    <loc>${SITE}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.path === '/' || p.path === '/icsf' ? 'weekly' : 'yearly'}</changefreq>
    <priority>${p.path === '/' ? '1.0' : p.path === '/icsf' ? '0.9' : '0.4'}</priority>
  </url>`).join('\n');
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
}

export default defineConfig({
  plugins: [react(), seoPages()],
  server: { port: 5173 }
});

// Static build: renders every page to dist/<path>/index.html, copies public/,
// and writes sitemap.xml, robots.txt and search-index.json.
// Run: node build.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import { site, focusAreas, projects, board, advisors, staff, youthExco } from './src/data.mjs';
import { missingPhotos } from './src/layout.mjs';
import { home } from './src/pages/home.mjs';
import * as P from './src/pages/inner.mjs';

const DIST = path.resolve('dist');
const V = Date.now().toString(36);
await fs.rm(DIST, { recursive: true, force: true });
await fs.cp('public', DIST, { recursive: true });

const sortedProjects = [...projects].sort((a, b) => b.date.localeCompare(a.date));
const routes = [
  ['/', home()],
  ['/about/', P.about()],
  ['/team/', P.team()],
  ['/youth-chapter/', P.youth()],
  ['/focus-areas/', P.focusIndex()],
  ...focusAreas.map((f) => [`/focus-areas/${f.slug}/`, P.focusDetail(f)]),
  ['/projects/', P.projectsIndex()],
  ...sortedProjects.map((p, i, list) => [`/projects/${p.slug}/`, P.projectDetail(p, i, list)]),
  ['/gallery/', P.galleryPage()],
  ['/get-involved/', P.getInvolved()],
  ['/contact/', P.contact()],
  ['/appointment/', P.appointment()],
  ['/privacy/', P.privacy()],
];

for (const [route, html] of routes) {
  const dir = path.join(DIST, route);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'index.html'), html.replaceAll('__V__', V));
}
await fs.writeFile(path.join(DIST, '404.html'), P.notFound().replaceAll('__V__', V));

const today = new Date().toISOString().slice(0, 10);
await fs.writeFile(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(([r]) => `  <url><loc>${site.url}${r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : r.split('/').length > 3 ? '0.6' : '0.8'}</priority></url>`).join('\n')}
</urlset>\n`);
await fs.writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`);

const idx = [
  { title: 'About I4SAFE', url: '/about/', type: 'Page', text: 'Who we are, mission, vision, values, pillars: promotion, awareness, provision. Founded 2022.' },
  { title: 'Our Team', url: '/team/', type: 'Page', text: [...board, ...advisors, ...staff].map((p) => `${p.name} ${p.role}`).join(', ') },
  { title: 'Youth Chapter', url: '/youth-chapter/', type: 'Page', text: 'Youth4Safe Migration and Social Justice youth wing. Youth Exco: ' + youthExco.map((p) => p.name).join(', ') },
  { title: 'Get Involved', url: '/get-involved/', type: 'Page', text: 'Membership application, volunteer registration, partnership enquiry, donate.' },
  { title: 'Contact Us', url: '/contact/', type: 'Page', text: `Phone ${site.phones.join(' ')} email ${site.email}. Osogbo, Ibadan offices. Report a case.` },
  { title: 'Book an Appointment', url: '/appointment/', type: 'Page', text: 'Confidential appointment in Osogbo, Ibadan or by phone.' },
  { title: 'Gallery', url: '/gallery/', type: 'Page', text: 'Photographs of activities, outreach and community engagement.' },
  ...focusAreas.map((f) => ({ title: f.title, url: `/focus-areas/${f.slug}/`, type: 'Focus area', text: f.short + ' ' + f.body.join(' ') })),
  ...projects.map((p) => ({ title: p.title, url: `/projects/${p.slug}/`, type: p.category, text: p.excerpt + ' ' + p.body.join(' ') })),
];
await fs.writeFile(path.join(DIST, 'search-index.json'), JSON.stringify(idx));

console.log(`Built ${routes.length + 1} pages into dist/`);
if (missingPhotos.size) console.warn(`WARNING: ${missingPhotos.size} photos missing locally (run node scripts/fetch-images.mjs):`, [...missingPhotos].join(', '));

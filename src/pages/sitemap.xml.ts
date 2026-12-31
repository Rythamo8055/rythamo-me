import type { APIRoute } from 'astro';
import { getTeamMembers, getPrimaryMember } from '../lib/team';

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const members = getTeamMembers();
  const primary = getPrimaryMember();

  const urls = [
    { loc: 'https://me.rythamo.com/', priority: '1.0', changefreq: 'weekly' },
    { loc: 'https://me.rythamo.com/about', priority: '0.9', changefreq: 'monthly' },
    ...members
      .filter((m) => m.slug !== primary.slug)
      .map((m) => ({ loc: `https://me.rythamo.com/${m.slug}/`, priority: '0.9', changefreq: 'monthly' })),
    ...primary.notes.map((n) => ({
      loc: `https://me.rythamo.com${n.url}`,
      priority: '0.7',
      changefreq: 'yearly',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

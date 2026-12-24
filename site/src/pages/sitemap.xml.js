// Sitemap, built from the page list and public/data/posts.json.
import data from '../../public/data/posts.json';
const SITE = 'https://jahwarhar.com';
export function GET() {
  // lastmod only where we know when the content changed (articles); Google ignores lastmod that changes on every build.
  const pages = ['/', '/research/', '/innovation/', '/ventures/', '/leadership/', '/work-with-me/', '/students/', '/dr-j/', '/dr-j/en/', '/writing/', '/catatan/'].map((x) => ({ loc: x }));
  const posts = data.posts.map((p) => ({ loc: p.url, lastmod: p.date }));
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...pages, ...posts].map((x) => `  <url><loc>${SITE}${x.loc}</loc>${x.lastmod ? `<lastmod>${x.lastmod}</lastmod>` : ''}</url>`).join('\n') + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

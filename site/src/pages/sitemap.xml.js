// Sitemap, built from the page list and public/data/posts.json.
import data from '../../public/data/posts.json';
const SITE = 'https://jahwarhar.com';
export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ['/', '/research/', '/innovation/', '/ventures/', '/leadership/', '/work-with-me/', '/students/', '/industry/', '/dr-j/', '/dr-j/en/', '/writing/', '/catatan/', ...data.posts.map((p) => p.url)];
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((x) => `  <url><loc>${SITE}${x}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

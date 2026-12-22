// RSS feed for the essays, built from public/data/posts.json.
import data from '../../public/data/posts.json';
const SITE = 'https://jahwarhar.com';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function GET() {
  const items = data.posts.map((p) => `  <item>
    <title>${esc(p.title)}</title>
    <link>${SITE}${p.url}</link>
    <guid>${SITE}${p.url}</guid>
    <pubDate>${new Date(p.date + 'T08:00:00+08:00').toUTCString()}</pubDate>
    <description>${esc(p.summary)}</description>
  </item>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Catatan Dr J</title>
  <link>${SITE}/catatan/</link>
  <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
  <description>Sains, data dan kerjaya dalam bahasa mudah, oleh Dr. Jahwarhar Izuan (UPNM).</description>
  <language>ms</language>
${items}
</channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

#!/usr/bin/env python3
"""Jana catatan/index.html, feed.xml dan sitemap.xml daripada data/posts.json.

Dijalankan automatik oleh GitHub Actions setiap kali laman dikemas kini.
Boleh juga dijalankan sendiri: python3 scripts/build.py
"""
import json, html, pathlib, datetime
from email.utils import format_datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://jahwarhar.com"
posts = json.loads((ROOT / "data/posts.json").read_text(encoding="utf-8"))["posts"]
head = (ROOT / "scripts/_head.html").read_text(encoding="utf-8")
foot = (ROOT / "scripts/_foot.html").read_text(encoding="utf-8")
BULAN = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"]

def tarikh(d):
    y, m, dd = map(int, d.split("-"))
    return f"{dd} {BULAN[m-1]} {y}"

# ---- catatan/index.html
rows = "\n".join(
    f'<a class="post-row" href="..{html.escape(p["url"])}"><span class="tag">{html.escape(p["tag"])}</span>'
    f'<span class="title">{html.escape(p["title"])}<br><span class="muted" style="font-size:15px;font-weight:400">{html.escape(p["summary"])}</span></span>'
    f'<span class="date">{tarikh(p["date"])}</span></a>'
    for p in posts)
body = f'''<main id="utama" class="wrap section stack" style="gap:28px">
  <div class="stack" style="gap:8px;max-width:720px">
    <p class="eyebrow">Catatan Dr J</p>
    <h1 class="h2" style="font-size:clamp(34px,5vw,46px)">Sains, data &amp; kerjaya, dalam bahasa mudah</h1>
    <p class="muted" style="font-size:17px">Oleh Dr. Jahwarhar Izuan Abdul Rashid. Versi bertulis video saya, lengkap dengan sumber data. <a href="../feed.xml">Langgan RSS</a></p>
  </div>
  <div class="posts">
{rows}
  </div>
</main>
'''
page = head.format(base="..", title="Catatan", desc="Catatan Dr J tentang sains, data, kerjaya dan pendidikan, dalam bahasa Melayu yang mudah.",
                   path="/catatan/", ogtype="website", jsonld="", cur=' aria-current="page"') + body + foot.format(base="..")
(ROOT / "catatan/index.html").write_text(page, encoding="utf-8")

# ---- feed.xml (RSS 2.0)
items = "\n".join(f"""  <item>
    <title>{html.escape(p['title'])}</title>
    <link>{SITE}{p['url']}</link>
    <guid>{SITE}{p['url']}</guid>
    <pubDate>{format_datetime(datetime.datetime.fromisoformat(p['date'] + 'T08:00:00+08:00'))}</pubDate>
    <description>{html.escape(p['summary'])}</description>
  </item>""" for p in posts)
feed = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Catatan Dr J</title>
  <link>{SITE}/catatan/</link>
  <atom:link href="{SITE}/feed.xml" rel="self" type="application/rss+xml"/>
  <description>Sains, data dan kerjaya dalam bahasa mudah, oleh Dr. Jahwarhar Izuan (UPNM).</description>
  <language>ms</language>
{items}
</channel>
</rss>
"""
(ROOT / "feed.xml").write_text(feed, encoding="utf-8")

# ---- sitemap.xml
today = datetime.date.today().isoformat()
urls = ["/", "/research/", "/innovation/", "/ventures/", "/leadership/", "/work-with-me/", "/students/", "/industry/", "/dr-j/", "/dr-j/en/", "/catatan/"] + [p["url"] for p in posts]
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(
    f"  <url><loc>{SITE}{u}</loc><lastmod>{today}</lastmod></url>" for u in urls) + "\n</urlset>\n"
(ROOT / "sitemap.xml").write_text(sm, encoding="utf-8")
print(f"build ok: {len(posts)} catatan")

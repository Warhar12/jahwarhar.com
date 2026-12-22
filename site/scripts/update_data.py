#!/usr/bin/env python3
"""Kemas kini automatik public/data/publications.json dan public/data/metrics.json dari OpenAlex.

OpenAlex ialah pangkalan data akademik terbuka (https://openalex.org) dan percuma.
Profil: ORCID 0000-0002-2071-4954. Dijalankan setiap minggu oleh GitHub Actions.
"""
import json, pathlib, urllib.request, urllib.parse, datetime, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
ORCID = "0000-0002-2071-4954"
MAILTO = "jahwarhar@upnm.edu.my"  # OpenAlex minta e-mel untuk 'polite pool'
UA = {"User-Agent": f"jahwarhar.com updater (mailto:{MAILTO})"}

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)

def topic(t):
    t = t.lower()
    if any(k in t for k in ["gut", "bipolar", "depress", "microbiom", "mental health"]):
        return "gut-brain"
    if any(k in t for k in ["organophosph", "nerve agent", "warfare", "malathion", "acephate", "methylphosphonic", "pesticide", "sarin"]):
        return "chemical"
    if any(k in t for k in ["dengue", "dna", "pyocyanin", "pseudomonas", "cortisol", "uric", "sensor", "nanowire", "electrochem", "polypyrrole", "graphene", "aptamer", "colorimetr", "arsenic"]):
        return "biosensor"
    return "other"

today = datetime.date.today().isoformat()
author = get(f"https://api.openalex.org/authors/orcid:{ORCID}?mailto={MAILTO}")
aid = author["id"].rsplit("/", 1)[-1]
stats = author.get("summary_stats", {})

# --- metrics
mpath = ROOT / "public/data/metrics.json"
metrics = json.loads(mpath.read_text(encoding="utf-8"))
if metrics.get("auto", True):
    metrics.update({
        "citations": author.get("cited_by_count", metrics.get("citations")),
        "h_index": stats.get("h_index", metrics.get("h_index")),
        "i10_index": stats.get("i10_index", metrics.get("i10_index")),
        "works": author.get("works_count", metrics.get("works")),
        "updated": today,
    })
    mpath.write_text(json.dumps(metrics, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

# --- publications
works, cursor = [], "*"
while cursor:
    q = urllib.parse.urlencode({"filter": f"author.id:{aid}", "per-page": 200, "cursor": cursor, "mailto": MAILTO,
                                "select": "title,publication_year,doi,cited_by_count,primary_location,type"})
    page = get(f"https://api.openalex.org/works?{q}")
    works += page.get("results", [])
    cursor = page.get("meta", {}).get("next_cursor")
    if not page.get("results"):
        break

seen, out = set(), []
for w in works:
    title = (w.get("title") or "").strip()
    key = title.lower()[:80]
    if not title or key in seen:
        continue
    seen.add(key)
    src = ((w.get("primary_location") or {}).get("source") or {})
    out.append({
        "year": w.get("publication_year") or 0,
        "title": title,
        "venue": src.get("display_name") or "",
        "doi": (w.get("doi") or "").replace("https://doi.org/", ""),
        "cites": w.get("cited_by_count") or 0,
        "topic": topic(title),
    })

if len(out) < 20:
    print(f"OpenAlex hanya pulangkan {len(out)} karya — senarai sedia ada dikekalkan.")
    sys.exit(0)

out.sort(key=lambda x: (-x["year"], -x["cites"]))
ppath = ROOT / "public/data/publications.json"
old = json.loads(ppath.read_text(encoding="utf-8"))
ppath.write_text(json.dumps({"_panduan": old.get("_panduan", ""), "source": "OpenAlex (automatik)", "updated": today, "works": out},
                            ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"ok: {len(out)} karya, {author.get('cited_by_count')} sitasi, h-index {stats.get('h_index')}")

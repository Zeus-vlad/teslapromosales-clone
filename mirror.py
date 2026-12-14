#!/usr/bin/env python3
"""
mirror.py — full frontend capture of teslapromosales.com
Runs on a GitHub Actions runner (full egress). Stdlib only.

Layout produced under mirror/:
  pages/   raw HTML per route (index.html, compare.html, vehicles/cybertruck.html, ...)
  assets/  same-origin assets at their original path (assets/hero-*.jpg, ...)
  external/<host>/<path>  cross-origin assets (fonts, CDNs)
  _meta/   sitemap.xml, headers.json, manifest.json

Output: commits everything to branch `mirror` and pushes with GITHUB_TOKEN.
"""
import re, os, sys, json, time, gzip, ssl, subprocess
import urllib.request, urllib.parse

BASE_HOSTS = ("teslapromosales.com", "www.teslapromosales.com")
ROOT = "https://teslapromosales.com"
REPO = "Zeus-vlad/teslapromosales-clone"
TOKEN = os.environ.get("GITHUB_TOKEN", "")
OUT = "mirror"
UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
MAX_PAGES = 80
SLEEP = 0.35
ASSET_EXTS = (".js", ".mjs", ".css", ".jpg", ".jpeg", ".png", ".webp", ".svg",
              ".gif", ".ico", ".woff", ".woff2", ".ttf", ".otf", ".mp4", ".webm",
              ".avif", ".json", ".webmanifest", ".map", ".txt", ".xml")

manifest = {"files": {}, "api_hints": [], "page_headers": {}, "errors": [],
            "crawl": {"pages": 0, "assets_same": 0, "assets_ext": 0}}
saved_paths = set()
asset_queue = []
asset_seen = set()
link_queue = []
page_html = {}
api_hints = set()

CTX = ssl.create_default_context()


def log(*a):
    print(*a, flush=True)


def fetch(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA, "Accept": "*/*", "Accept-Encoding": "gzip"})
    with urllib.request.urlopen(req, timeout=45, context=CTX) as r:
        raw = r.read()
        if (r.headers.get("Content-Encoding") or "").lower() == "gzip":
            raw = gzip.decompress(raw)
        return raw, dict(r.headers), r.status


def save(rel, data):
    rel = rel.lstrip("/")
    if rel in saved_paths:
        return rel
    saved_paths.add(rel)
    p = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(p) or OUT, exist_ok=True)
    with open(p, "wb") as f:
        f.write(data)
    manifest["files"][rel] = len(data)
    return rel


def host_of(u):
    return urllib.parse.urlparse(u).netloc


def enqueue_asset(u):
    if u in asset_seen:
        return
    asset_seen.add(u)
    asset_queue.append(u)


def enqueue_link(u):
    if u not in link_queue:
        link_queue.append(u)


def extract_refs(base_url, html):
    """Return (links, asset_urls) found in html, resolved against base_url."""
    links, assets = [], []
    for m in re.finditer(r"""(?:href|src|poster|data-src|data-poster)\s*=\s*["']([^"'#\s]+?)["']""", html):
        href = m.group(1)
        if href.startswith(("data:", "javascript:", "mailto:", "tel:", "#", "{")):
            continue
        u = urllib.parse.urljoin(base_url, href)
        ext = os.path.splitext(urllib.parse.urlparse(u).path)[1].lower()
        if ext in ASSET_EXTS:
            assets.append(u)
        elif ext in ("", ".html", ".htm"):
            links.append(u)
    for m in re.finditer(r"""srcset\s*=\s*["']([^"']+)["']""", html):
        for part in m.group(1).split(","):
            cand = part.strip().split(" ")[0]
            if cand and not cand.startswith(("data:", "http")) or (cand and cand.startswith("http")):
                if cand.startswith("data:"):
                    continue
                u = urllib.parse.urljoin(base_url, cand)
                ext = os.path.splitext(urllib.parse.urlparse(u).path)[1].lower()
                if ext:
                    assets.append(u)
    return links, assets


# ---------------------------------------------------------------- 1. sitemap
seeds = [ROOT + "/"]
try:
    sm, _, _ = fetch(ROOT + "/sitemap.xml")
    save("_meta/sitemap.xml", sm)
    for m in re.finditer(rb"<loc>\s*([^<]+?)\s*</loc>", sm):
        u = m.group(1).decode().strip()
        if host_of(u) in BASE_HOSTS:
            seeds.append(u)
    log(f"sitemap seeds: {len(seeds)}")
except Exception as e:
    manifest["errors"].append(f"sitemap: {e}")

for p in ("vehicles", "inventory", "invest", "portfolio", "reserve",
          "compare", "about", "contact", "support"):
    seeds.append(ROOT + "/" + p)

for u in dict.fromkeys(seeds):
    enqueue_link(u)

# ---------------------------------------------------------------- 2. crawl pages
visited = set()
while link_queue and manifest["crawl"]["pages"] < MAX_PAGES:
    url = link_queue.pop(0)
    pu = urllib.parse.urlparse(url)
    if pu.netloc not in BASE_HOSTS:
        continue
    path = pu.path or "/"
    if path in visited:
        continue
    visited.add(path)
    try:
        raw, hdrs, status = fetch(url)
    except Exception as e:
        manifest["errors"].append(f"page {url}: {e}")
        continue
    html = raw.decode("utf-8", "replace")
    page_html[path] = html

    if path == "/":
        rel = "pages/index.html"
    else:
        rel = "pages" + path.rstrip("/") + ".html"

    save(rel, raw)
    manifest["crawl"]["pages"] += 1
    manifest["page_headers"][path] = {
        "status": status,
        **{k: hdrs.get(k) for k in ("content-type", "server", "x-powered-by",
                                    "cf-ray", "cache-control", "etag",
                                    "last-modified", "content-encoding")
           if hdrs.get(k)},
    }
    links, assets = extract_refs(url, html)
    for u in links:
        up = urllib.parse.urlparse(u)
        if up.netloc in BASE_HOSTS and not up.path.startswith(("/api/", "_next/data")):
            enqueue_link(u)
    for u in assets:
        enqueue_asset(u)
    log(f"page {path} -> {rel} ({len(raw)}b, links+{len(links)} assets+{len(assets)})")
    time.sleep(SLEEP)

# ---------------------------------------------------------------- 3. assets (2 passes: css url(), js api hints)
for rnd in range(2):
    while asset_queue:
        u = asset_queue.pop(0)
        up = urllib.parse.urlparse(u)
        try:
            raw, hdrs, status = fetch(u)
        except Exception as e:
            manifest["errors"].append(f"asset {u}: {e}")
            continue
        if up.netloc in BASE_HOSTS:
            rel = up.path.lstrip("/")
            manifest["crawl"]["assets_same"] += 1
        else:
            rel = f"external/{up.netloc}{up.path}"
            manifest["crawl"]["assets_ext"] += 1
        save(rel, raw)

        ext = os.path.splitext(up.path)[1].lower()
        if ext == ".css":
            css = raw.decode("utf-8", "replace")
            for m in re.finditer(r"""url\(\s*["']?([^"')]+?)["']?\s*\)""", css):
                cand = m.group(1)
                if cand.startswith(("data:", "#", "http")) or cand.startswith("//"):
                    cu = cand if cand.startswith("http") else (
                        "https:" + cand if cand.startswith("//")
                        else urllib.parse.urljoin(u, cand))
                    if not cu.startswith("data:"):
                        enqueue_asset(cu)
        elif ext in (".js", ".mjs"):
            js = raw.decode("utf-8", "replace")
            for m in re.finditer(r"""["'`](/?(?:api|wp-json|trpc)/[^"'`\s)\\]{3,})["'`]""", js):
                api_hints.add(m.group(1))
            for m in re.finditer(r"""["'`](https?://[a-z0-9.-]+/api/[^"'`\s)\\]{3,})["'`]""", js, re.I):
                api_hints.add(m.group(1))
            # dynamic hashed asset imports referenced as strings
            for m in re.finditer(r"""["'`](/assets/[^"'`\s)]+?\.[a-z0-9]{4,})["'`]""", js):
                enqueue_asset(urllib.parse.urljoin(ROOT, m.group(1)))
        log(f"asset {u} -> {rel} ({len(raw)}b, {status})")
        time.sleep(0.15)

manifest["api_hints"] = sorted(api_hints)

# ---------------------------------------------------------------- 4. meta + manifest
with open(os.path.join(OUT, "_meta", "headers.json"), "w") as f:
    json.dump(manifest["page_headers"], f, indent=1)
with open(os.path.join(OUT, "_meta", "manifest.json"), "w") as f:
    json.dump(manifest, f, indent=1)

total = sum(manifest["files"].values())
log(f"CAPTURED pages={manifest['crawl']['pages']} "
    f"assets_same={manifest['crawl']['assets_same']} "
    f"assets_ext={manifest['crawl']['assets_ext']} "
    f"files={len(manifest['files'])} bytes={total}")

# ---------------------------------------------------------------- 5. push branch `mirror`
if not TOKEN:
    log("no GITHUB_TOKEN — leaving files in workspace")
    sys.exit(0)

subprocess.run(["git", "init", "-b", "mirror"], check=True)
subprocess.run(["git", "checkout", "-B", "mirror"], check=True)
subprocess.run(["git", "config", "user.email", "sonny@corleone.family"], check=True)
subprocess.run(["git", "config", "user.name", "Sonny"], check=True)
subprocess.run(["git", "add", "-A"], check=True)
subprocess.run(["git", "commit", "-m",
                "mirror: full capture of teslapromosales.com"], check=True)
remote = "https://x-access-token:" + TOKEN + "@github.com/" + REPO + ".git"
subprocess.run(["git", "push", "--force", remote, "mirror:mirror"], check=True)
log("PUSHED branch mirror")
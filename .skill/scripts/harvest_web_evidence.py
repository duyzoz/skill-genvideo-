#!/usr/bin/env python3
"""
v3.0 Precision Web Evidence Harvester, CDP DOM-Exact Highlighter & Official Iconify SVG Downloader (@Duyvibecoding).
100% Content-Agnostic: works on ANY GitHub repo URL, blog post, technical report, or product webpage.

Major v3.0 Upgrades:
  1. `--highlight-targets "URL||EXACT PHRASE||tag"`:
     Connects to headless Edge/Chrome via Chrome DevTools Protocol (CDP + native Python websocket),
     navigates directly to the real evidence article, scrolls the EXACT matching quote/headline cleanly
     into view, captures a crisp screenshot, AND records 0.0px-accurate DOM `Range.getClientRects()`
     percentages `{xPct, yPct, wPct, hPct}` directly into `evidence_manifest.json`!
  2. `--icons "logos:rust,logos:microsoft-windows-icon,fluent-color:chip-24,..."`:
     Downloads 100% authentic full-color official SVGs directly from Iconify (`api.iconify.design`)
     so videos NEVER use crude hand-drawn CPU/RAM/GPU slop icons!
  3. GitHub Stars/Forks/License + `/releases` downloads + `/users/{owner}` author profile + isolated temp profiles.
"""
import os
import re
import sys
import time
import json
import base64
import socket
import shutil
import tempfile
import argparse
import subprocess
import urllib.request
import urllib.parse
from html.parser import HTMLParser
from PIL import Image

USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

try:
    from scrapling.fetchers import Fetcher as _ScraplingFetcher
    HAS_SCRAPLING = True
except Exception:
    _ScraplingFetcher = None
    HAS_SCRAPLING = False

try:
    from scrapling.fetchers import StealthyFetcher as _StealthyFetcher
    HAS_STEALTHY = True
except Exception:
    _StealthyFetcher = None
    HAS_STEALTHY = False


class PageMetaParser(HTMLParser):
    def __init__(self, base_url):
        super().__init__()
        self.base_url = base_url
        self.in_title = False
        self.in_skip = False
        self.title = ""
        self.meta = {}
        self.images = []
        self.text_chunks = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag in ("script", "style", "noscript", "svg"):
            self.in_skip = True
        elif tag == "meta":
            key = d.get("property") or d.get("name") or ""
            val = d.get("content") or ""
            if key and val:
                self.meta[key.lower()] = val
        elif tag == "img":
            src = d.get("src") or d.get("data-src") or ""
            if src and not src.startswith("data:"):
                abs_url = urllib.parse.urljoin(self.base_url, src)
                if abs_url not in self.images:
                    self.images.append(abs_url)

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag in ("script", "style", "noscript", "svg"):
            self.in_skip = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data.strip()
        elif not self.in_skip:
            txt = " ".join(data.split())
            if len(txt) >= 3:
                self.text_chunks.append(txt)


def http_get_bytes(url, headers=None, timeout=18):
    """v4.1 3-Tier Scrapling Fetcher (TLS Fetcher -> StealthyFetcher anti-bot -> urllib)."""
    if HAS_SCRAPLING and not url.startswith("https://api.github.com"):
        try:
            resp = _ScraplingFetcher.get(
                url,
                headers=headers or {},
                stealthy_headers=True,
                follow_redirects=True,
                timeout=timeout,
            )
            status = getattr(resp, "status", 200)
            body = getattr(resp, "body", None)
            if body is None and hasattr(resp, "text"):
                body = resp.text.encode("utf-8", errors="ignore")
            is_cf_block = body and (b"Just a moment..." in body[:2000] or b"cf-browser-verification" in body[:4000])
            if status in (200, 201) and body and len(body) > 0 and not is_cf_block:
                ctype = ""
                if hasattr(resp, "headers") and isinstance(resp.headers, dict):
                    ctype = resp.headers.get("content-type") or resp.headers.get("Content-Type") or ""
                return bytes(body), ctype
        except Exception:
            pass
    # Tier 2: Escalate HTML page fetches to StealthyFetcher (Cloudflare / JS challenge bypass)
    if HAS_STEALTHY and url.startswith("http") and not any(url.lower().endswith(ext) for ext in (".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif")) and "api.github.com" not in url:
        try:
            resp = _StealthyFetcher.fetch(url, headless=True, network_idle=True)
            body = getattr(resp, "body", None)
            if body is None and hasattr(resp, "text"):
                body = resp.text.encode("utf-8", errors="ignore")
            if body and len(body) > 512:
                return bytes(body), "text/html"
        except Exception:
            pass
    hdrs = {"User-Agent": USER_AGENT}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read(), resp.headers.get("Content-Type", "")


def download_file(url, dst_path, min_bytes=512):
    try:
        data, _ = http_get_bytes(url)
        if len(data) < min_bytes:
            return False
        with open(dst_path, "wb") as f:
            f.write(data)
        return True
    except Exception:
        return False


def download_iconify_svg(icon_spec: str, dst_path: str) -> bool:
    """Downloads authentic official vector SVG from Iconify API (`prefix:name`, e.g. `logos:rust`)."""
    spec = icon_spec.strip()
    if ":" in spec:
        prefix, name = spec.split(":", 1)
    else:
        prefix, name = "logos", spec
    url = f"https://api.iconify.design/{urllib.parse.quote(prefix)}/{urllib.parse.quote(name)}.svg"
    try:
        data, _ = http_get_bytes(url, timeout=15)
        text = data.decode("utf-8", errors="ignore").strip()
        if not text.startswith("<svg") or len(text) < 80:
            return False
        with open(dst_path, "w", encoding="utf-8") as f:
            f.write(text)
        return True
    except Exception:
        return False


def find_headless_browser():
    candidates = [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
    ]
    for c in candidates:
        if os.path.exists(c):
            return c
    for cmd in ("msedge", "chrome", "chromium", "google-chrome"):
        found = shutil.which(cmd)
        if found:
            return found
    return None


def _pick_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def capture_dom_highlighted_evidence(browser_exe, url, phrase, out_png, width=1280, height=780):
    """
    Launches headless Edge/Chrome with CDP, scrolls the EXACT target phrase cleanly into view,
    extracts 0.0px-exact DOM Range.getClientRects() percentages, and captures a crisp PNG!
    Returns dict: {"ok": bool, "matched": bool, "highlights": [...], "error": str|None}
    """
    if not browser_exe:
        return {"ok": False, "matched": False, "highlights": [], "error": "no_browser"}
    try:
        import websocket
    except ImportError:
        return {"ok": False, "matched": False, "highlights": [], "error": "no_websocket_module"}

    port = _pick_free_port()
    prof_dir = tempfile.mkdtemp(prefix="cdp_ev_")
    proc = None
    ws = None
    try:
        proc = subprocess.Popen(
            [
                browser_exe,
                "--headless=new",
                "--disable-gpu",
                "--hide-scrollbars",
                "--no-sandbox",
                "--disable-extensions",
                f"--remote-debugging-port={port}",
                f"--user-data-dir={prof_dir}",
                f"--window-size={width},{height}",
                "about:blank",
            ],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

        # Wait for DevTools JSON endpoint
        ws_url = None
        for _ in range(40):
            try:
                raw, _ = http_get_bytes(f"http://127.0.0.1:{port}/json", timeout=2)
                tabs = json.loads(raw.decode("utf-8", errors="ignore"))
                for tb in tabs:
                    if tb.get("type") == "page" and tb.get("webSocketDebuggerUrl"):
                        ws_url = tb["webSocketDebuggerUrl"]
                        break
                if ws_url:
                    break
            except Exception:
                time.sleep(0.25)

        if not ws_url:
            return {"ok": False, "matched": False, "highlights": [], "error": "cdp_timeout"}

        ws = websocket.create_connection(ws_url, timeout=25)
        msg_id = 0

        def cdp(method, params=None):
            nonlocal msg_id
            msg_id += 1
            ws.send(json.dumps({"id": msg_id, "method": method, "params": params or {}}))
            deadline = time.time() + 25
            while time.time() < deadline:
                resp = json.loads(ws.recv())
                if resp.get("id") == msg_id:
                    return resp.get("result", {})
            raise TimeoutError(f"CDP timeout on {method}")

        cdp("Page.enable")
        cdp("Runtime.enable")
        cdp("Emulation.setDeviceMetricsOverride", {
            "width": width,
            "height": height,
            "deviceScaleFactor": 2,
            "mobile": False,
        })
        cdp("Page.navigate", {"url": url})
        # Wait for page ready + fonts + images
        time.sleep(3.5)

        # Locate exact phrase in DOM, scroll cleanly into upper-center, and measure exact Range rects!
        js_find = f"""
        (() => {{
          const needleRaw = {json.dumps(phrase)};
          const needle = needleRaw.trim().toLowerCase().replace(/\\s+/g, ' ');
          const W = window.innerWidth, H = window.innerHeight;
          // Dismiss common cookie banners unobtrusively
          document.querySelectorAll('[id*="cookie"],[class*="cookie"],[class*="consent"],[role="dialog"]').forEach(el => {{
            const r = el.getBoundingClientRect();
            if (r.height < H * 0.45) el.style.display = 'none';
          }});

          function findInNodes(query) {{
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walker.nextNode())) {{
              const parent = node.parentElement;
              if (!parent) continue;
              const tag = parent.tagName;
              if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') continue;
              const txt = node.nodeValue || '';
              const low = txt.toLowerCase();
              const idx = low.indexOf(query);
              if (idx !== -1) {{
                const st = window.getComputedStyle(parent);
                if (st.display === 'none' || st.visibility === 'hidden') continue;
                return {{ node, idx, len: query.length, parent }};
              }}
            }}
            return null;
          }}

          let hit = findInNodes(needle);
          // Fallback: try first 5 words of needle if exact multi-node match split across tags
          if (!hit && needle.split(' ').length > 4) {{
            hit = findInNodes(needle.split(' ').slice(0, 5).join(' '));
          }}
          if (!hit) {{
            // Search across block elements innerText as last fallback
            const blocks = Array.from(document.querySelectorAll('h1,h2,h3,p,li,blockquote'));
            for (const b of blocks) {{
              const t = (b.innerText || '').toLowerCase().replace(/\\s+/g, ' ');
              if (t.includes(needle)) {{
                b.scrollIntoView({{ block: 'center', behavior: 'instant' }});
                const r = b.getBoundingClientRect();
                return {{
                  matched: true,
                  mode: 'block',
                  rects: [{{
                    xPct: Number(((r.left / W) * 100).toFixed(2)),
                    yPct: Number(((r.top / H) * 100).toFixed(2)),
                    wPct: Number(((r.width / W) * 100).toFixed(2)),
                    hPct: Number(((r.height / H) * 100).toFixed(2)),
                  }}]
                }};
              }}
            }}
            return {{ matched: false, rects: [] }};
          }}

          hit.parent.scrollIntoView({{ block: 'center', behavior: 'instant' }});
          const range = document.createRange();
          range.setStart(hit.node, hit.idx);
          range.setEnd(hit.node, Math.min(hit.node.nodeValue.length, hit.idx + hit.len));
          const clientRects = Array.from(range.getClientRects()).filter(r => r.width > 6 && r.height > 6);
          const rects = clientRects.map(r => ({{
            xPct: Number(Math.max(0, ((r.left - 4) / W) * 100).toFixed(2)),
            yPct: Number(Math.max(0, ((r.top - 2) / H) * 100).toFixed(2)),
            wPct: Number(Math.min(100, ((r.width + 8) / W) * 100).toFixed(2)),
            hPct: Number(Math.min(100, ((r.height + 4) / H) * 100).toFixed(2)),
          }}));
          return {{ matched: rects.length > 0, mode: 'range', rects }};
        }})()
        """
        eval_res = cdp("Runtime.evaluate", {"expression": js_find, "returnByValue": True})
        val = (eval_res.get("result") or {}).get("value") or {"matched": False, "rects": []}
        time.sleep(0.35)

        shot = cdp("Page.captureScreenshot", {"format": "png"})
        b64 = shot.get("data", "")
        if not b64:
            return {"ok": False, "matched": False, "highlights": [], "error": "empty_screenshot"}
        with open(out_png, "wb") as f:
            f.write(base64.b64decode(b64))

        return {
            "ok": os.path.exists(out_png) and os.path.getsize(out_png) > 5000,
            "matched": bool(val.get("matched")),
            "highlights": val.get("rects", []),
            "error": None,
        }
    except Exception as e:
        return {"ok": False, "matched": False, "highlights": [], "error": str(e)}
    finally:
        if ws:
            try:
                ws.close()
            except Exception:
                pass
        if proc:
            try:
                proc.terminate()
                proc.wait(timeout=3)
            except Exception:
                try:
                    proc.kill()
                except Exception:
                    pass
        shutil.rmtree(prof_dir, ignore_errors=True)


def capture_headless_screenshot(browser_exe, url, out_png, width=1440, height=900, virtual_time_ms=4500):
    if not browser_exe:
        return False
    prof_dir = tempfile.mkdtemp(prefix="edge_ss_")
    cmd = [
        browser_exe,
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--no-sandbox",
        "--disable-extensions",
        f"--user-data-dir={prof_dir}",
        f"--window-size={width},{height}",
        f"--virtual-time-budget={virtual_time_ms}",
        f"--screenshot={out_png}",
        url,
    ]
    try:
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=35)
        return os.path.exists(out_png) and os.path.getsize(out_png) > 5000
    except Exception:
        return False
    finally:
        shutil.rmtree(prof_dir, ignore_errors=True)


def harvest_github_repo(owner, repo, raw_dir, report):
    api_url = f"https://api.github.com/repos/{owner}/{repo}"
    try:
        data, _ = http_get_bytes(api_url, headers={"Accept": "application/vnd.github+json"})
        info = json.loads(data.decode("utf-8", errors="ignore"))
        report["github_metrics"] = {
            "full_name": info.get("full_name"),
            "description": info.get("description"),
            "stars": info.get("stargazers_count"),
            "forks": info.get("forks_count"),
            "watchers": info.get("subscribers_count"),
            "open_issues": info.get("open_issues_count"),
            "language": info.get("language"),
            "license": (info.get("license") or {}).get("spdx_id"),
            "homepage": info.get("homepage"),
            "topics": info.get("topics", []),
            "default_branch": info.get("default_branch", "main"),
            "owner_avatar": (info.get("owner") or {}).get("avatar_url"),
        }
        av_url = report["github_metrics"]["owner_avatar"]
        if av_url:
            av_path = os.path.join(raw_dir, f"github_owner_{owner}.png")
            if download_file(av_url, av_path):
                report["downloaded_files"].append(av_path)

        try:
            u_bytes, _ = http_get_bytes(f"https://api.github.com/users/{owner}", headers={"Accept": "application/vnd.github+json"})
            u_info = json.loads(u_bytes.decode("utf-8", errors="ignore"))
            report["github_metrics"]["author"] = {
                "login": u_info.get("login"),
                "name": u_info.get("name"),
                "bio": u_info.get("bio"),
                "blog": u_info.get("blog"),
                "twitter_username": u_info.get("twitter_username"),
                "followers": u_info.get("followers"),
                "location": u_info.get("location"),
            }
        except Exception:
            pass

        try:
            rel_bytes, _ = http_get_bytes(
                f"https://api.github.com/repos/{owner}/{repo}/releases?per_page=100",
                headers={"Accept": "application/vnd.github+json"},
            )
            rels = json.loads(rel_bytes.decode("utf-8", errors="ignore"))
            if isinstance(rels, list):
                total_dl = sum(int(a.get("download_count", 0)) for r in rels for a in (r.get("assets") or []))
                report["github_metrics"]["releases_count"] = len(rels)
                report["github_metrics"]["latest_release_tag"] = rels[0].get("tag_name") if rels else None
                report["github_metrics"]["latest_release_date"] = (rels[0].get("published_at") or "")[:10] if rels else None
                report["github_metrics"]["total_release_downloads"] = total_dl
        except Exception:
            pass

        branch = report["github_metrics"]["default_branch"] or "main"
        for readme_name in ("README.md", "readme.md"):
            rm_url = f"https://raw.githubusercontent.com/{owner}/{repo}/{branch}/{readme_name}"
            try:
                rm_bytes, _ = http_get_bytes(rm_url)
                rm_text = rm_bytes.decode("utf-8", errors="ignore")
                report["readme_excerpt"] = rm_text[:3500]
                img_urls = re.findall(r'!\[[^\]]*\]\(([^)\s]+)\)|<img[^>]+src=["\']([^"\']+)["\']', rm_text)
                seen = set()
                dl_idx = 0
                for m1, m2 in img_urls:
                    u = (m1 or m2).strip()
                    if not u or u in seen or "shields.io" in u or "badge" in u.lower():
                        continue
                    seen.add(u)
                    if not u.startswith(("http://", "https://")):
                        u = f"https://raw.githubusercontent.com/{owner}/{repo}/{branch}/{u.lstrip('./')}"
                    ext = os.path.splitext(urllib.parse.urlparse(u).path)[1].lower()
                    if ext not in (".png", ".jpg", ".jpeg", ".webp", ".gif"):
                        ext = ".png"
                    dl_idx += 1
                    if dl_idx > 12:
                        break
                    dst = os.path.join(raw_dir, f"readme_img_{dl_idx:02d}{ext}")
                    if download_file(u, dst):
                        report["downloaded_files"].append(dst)
                break
            except Exception:
                continue
    except Exception as e:
        report["errors"].append(f"github_api: {e}")


def harvest_webpage(url, raw_dir, browser_exe, tag, report):
    ss_desk = os.path.join(raw_dir, f"screenshot_{tag}_desktop.png")
    if capture_headless_screenshot(browser_exe, url, ss_desk, 1440, 900):
        report["screenshots"].append(ss_desk)
        try:
            im = Image.open(ss_desk)
            hero_crop = im.crop((0, 0, im.width, min(im.height, 680)))
            hero_path = os.path.join(raw_dir, f"screenshot_{tag}_hero_crop.png")
            hero_crop.save(hero_path)
            report["screenshots"].append(hero_path)
        except Exception:
            pass

    try:
        html_bytes, _ = http_get_bytes(url)
        html = html_bytes.decode("utf-8", errors="ignore")
        parser = PageMetaParser(url)
        parser.feed(html)
        page_entry = {
            "url": url,
            "title": parser.title,
            "description": parser.meta.get("og:description") or parser.meta.get("description", ""),
            "og_image": parser.meta.get("og:image", ""),
            "extracted_text_sample": " ".join(parser.text_chunks)[:3000],
            "detected_numbers": list(dict.fromkeys(re.findall(r"\b\d+(?:[.,]\d+)?\s*(?:%|x|k|K|M|B|GB|TB|ms|fps|stars|forks|tokens/s|USD|\$)\b", " ".join(parser.text_chunks))))[:40],
        }
        report["pages"].append(page_entry)

        if page_entry["og_image"]:
            og_url = urllib.parse.urljoin(url, page_entry["og_image"])
            og_dst = os.path.join(raw_dir, f"og_image_{tag}.png")
            if download_file(og_url, og_dst):
                report["downloaded_files"].append(og_dst)

        dl = 0
        for img_u in parser.images:
            low = img_u.lower()
            if any(skip in low for skip in ("pixel", "tracking", "avatar", "icon-16", "spacer", ".svg")):
                continue
            ext = os.path.splitext(urllib.parse.urlparse(img_u).path)[1].lower()
            if ext not in (".png", ".jpg", ".jpeg", ".webp"):
                ext = ".png"
            dl += 1
            if dl > 6:
                break
            dst = os.path.join(raw_dir, f"page_{tag}_img_{dl:02d}{ext}")
            if download_file(img_u, dst):
                report["downloaded_files"].append(dst)
    except Exception as e:
        report["errors"].append(f"webpage_{tag}: {e}")


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    ap = argparse.ArgumentParser(description="v3.0 Real Web Evidence Harvester + CDP DOM Highlighter + Iconify SVGs")
    ap.add_argument("url", help="Primary article, blog, product, or GitHub repo URL (or '-' to skip primary)")
    ap.add_argument("asset_dir", help="Target <Project_Name_English>/ASSET directory")
    ap.add_argument("--extra-urls", default="", help="Comma-separated additional URLs to screenshot & harvest")
    ap.add_argument("--brands", default="", help="Comma-separated SimpleIcons brand slugs")
    ap.add_argument("--icons", default="", help="Comma-separated Iconify official SVGs (e.g. 'logos:rust,logos:microsoft-windows-icon,fluent-color:chip-24')")
    ap.add_argument(
        "--highlight-targets",
        action="append",
        default=[],
        help="Repeatable 'URL||EXACT PHRASE||tag' for 0.0px DOM-exact scrolled highlight capture",
    )
    ap.add_argument(
        "--allow-partial",
        action="store_true",
        help="Exit 0 even if requested icons or DOM highlight captures failed (otherwise exits 1 on fatal asset failure)",
    )
    args = ap.parse_args()

    asset_dir = os.path.abspath(args.asset_dir)
    raw_dir = os.path.join(asset_dir, ".raw_cache")
    os.makedirs(raw_dir, exist_ok=True)

    browser_exe = find_headless_browser()
    report = {
        "primary_url": args.url,
        "browser_used": browser_exe or "NONE",
        "github_metrics": None,
        "pages": [],
        "screenshots": [],
        "dom_evidence": [],
        "downloaded_files": [],
        "brand_svgs": [],
        "iconify_svgs": [],
        "errors": [],
    }

    if args.url.strip() not in ("", "-"):
        gh_m = re.match(r"https?://(?:www\.)?github\.com/([^/]+)/([^/?#]+)", args.url.strip())
        if gh_m:
            owner, repo = gh_m.group(1), gh_m.group(2).removesuffix(".git")
            harvest_github_repo(owner, repo, raw_dir, report)
        harvest_webpage(args.url.strip(), raw_dir, browser_exe, "primary", report)

    gh_home = (report.get("github_metrics") or {}).get("homepage") or ""
    extra_list = [u.strip() for u in args.extra_urls.split(",") if u.strip()]
    if gh_home.startswith("http") and gh_home not in extra_list:
        extra_list.insert(0, gh_home)

    for i, eu in enumerate(extra_list, 1):
        harvest_webpage(eu, raw_dir, browser_exe, f"extra_{i}", report)

    # CDP DOM-Exact Scrolled Quote Captures (0.0px Highlighter Drift!)
    for idx, spec in enumerate(args.highlight_targets, 1):
        parts = spec.split("||")
        if len(parts) < 2:
            continue
        t_url = parts[0].strip()
        t_phrase = parts[1].strip()
        t_tag = re.sub(r"[^a-zA-Z0-9_-]", "_", parts[2].strip()) if len(parts) >= 3 else f"dom_{idx}"
        out_png = os.path.join(raw_dir, f"evidence_{t_tag}.png")
        res = capture_dom_highlighted_evidence(browser_exe, t_url, t_phrase, out_png)
        entry = {
            "tag": t_tag,
            "url": t_url,
            "phrase": t_phrase,
            "image": out_png if res["ok"] else None,
            "matched": res["matched"],
            "highlights": res["highlights"],
            "error": res["error"],
        }
        report["dom_evidence"].append(entry)
        if res["ok"]:
            report["screenshots"].append(out_png)
        print(
            f"[DOM_EVIDENCE] {t_tag}: ok={res['ok']} matched={res['matched']} boxes={len(res['highlights'])} err={res['error']}",
            flush=True,
        )

    # Official Iconify SVGs (Full-color authentic logos & hardware icons — zero slop!)
    for icon_spec in [ic.strip() for ic in args.icons.split(",") if ic.strip()]:
        safe_name = re.sub(r"[^a-zA-Z0-9_-]", "_", icon_spec.lower())
        svg_dst = os.path.join(raw_dir, f"icon_{safe_name}.svg")
        if download_iconify_svg(icon_spec, svg_dst):
            report["iconify_svgs"].append({"spec": icon_spec, "path": svg_dst})
        else:
            report["errors"].append(f"iconify_failed:{icon_spec}")

    # Optional SimpleIcons SVGs (lower min_bytes=120 so clean minimalist logos like Google/C never skip!)
    for slug in [b.strip().lower() for b in args.brands.split(",") if b.strip()]:
        svg_dst = os.path.join(raw_dir, f"brand_{slug}.svg")
        if download_file(f"https://cdn.simpleicons.org/{slug}", svg_dst, min_bytes=120):
            report["brand_svgs"].append(svg_dst)

    fatal_failures = []
    warnings = []
    if args.url.strip() not in ("", "-") and not report["pages"] and not report["screenshots"]:
        fatal_failures.append(f"primary_url_unreachable:{args.url}")
    for ev in report["dom_evidence"]:
        if not ev["ok"]:
            fatal_failures.append(f"dom_capture_failed:{ev['tag']}:{ev.get('error')}")
        elif not ev["matched"]:
            warnings.append(f"dom_phrase_unmatched:{ev['tag']}")
    for err in report["errors"]:
        if err.startswith("iconify_failed:"):
            fatal_failures.append(err)
        else:
            warnings.append(err)

    report["fatal_failures"] = fatal_failures
    report["warnings"] = warnings
    report_path = os.path.join(raw_dir, "evidence_manifest.json")
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)
    # Keep backward-compatible copy
    with open(os.path.join(raw_dir, "evidence_report.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    print(
        f"[HARVEST_EVIDENCE v4] Browser={report['browser_used']} | Screenshots={len(report['screenshots'])} "
        f"| DOM_Evidence={len(report['dom_evidence'])} | IconifySVGs={len(report['iconify_svgs'])} "
        f"| Fatal={len(fatal_failures)} | Warnings={len(warnings)}",
        flush=True,
    )
    print(f"[HARVEST_EVIDENCE v4] Manifest: {report_path}", flush=True)
    if fatal_failures and not args.allow_partial:
        print(f"[HARVEST_FATAL] Required evidence/icons failed: {fatal_failures} (pass --allow-partial to continue anyway)", file=sys.stderr, flush=True)
        sys.exit(1)


if __name__ == "__main__":
    main()

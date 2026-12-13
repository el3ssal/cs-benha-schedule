"""Static checks for docs/: links, demo labelling, meta, SW and XSS sinks."""

from __future__ import annotations
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
errors: list[str] = []


def require(condition: bool, message: str) -> None:
    if not condition:
        errors.append(message)


index = (DOCS / "index.html").read_text(encoding="utf-8")
for needle in ("بيانات تجريبية", "Demo", "og:image", "twitter:card", "canonical", 'hreflang="en"'):
    require(needle in index, f"index.html missing {needle}")
for ref in re.findall(r'(?:href|src)="(\./[^"#?]+)', index):
    require((DOCS / ref[2:]).exists(), f"missing linked file {ref}")
meta = json.loads((DOCS / "data/meta.json").read_text(encoding="utf-8"))
schedule = json.loads((DOCS / "data/schedule.json").read_text(encoding="utf-8"))
require(meta.get("source") == "demo" and meta.get("status") == "demo", "meta must label demo")
require(meta.get("events_count") == len(schedule["events"]), "meta events_count mismatch")
require(meta.get("students_count") == len(schedule["students"]), "meta students_count mismatch")
manifest = json.loads((DOCS / "manifest.json").read_text(encoding="utf-8"))
for icon in manifest.get("icons", []):
    require(
        (DOCS / icon["src"].removeprefix("./")).exists(), f"missing manifest icon {icon['src']}"
    )
sw = (DOCS / "sw.js").read_text(encoding="utf-8")
require("response.ok" in sw and "url.origin" in sw, "service worker must cache only ok same-origin")
shell = [
    "index.html",
    "css/style.css",
    "css/print.css",
    "js/app.js",
    "js/data.js",
    "manifest.json",
    "icons/favicon.svg",
    "icons/icon-192.png",
    "icons/icon-512.png",
    "fonts/cairo-400-arabic.woff2",
    "fonts/cairo-400-latin.woff2",
]
digest = hashlib.sha256()
for rel in shell:
    digest.update(rel.encode())
    digest.update((DOCS / rel).read_bytes())
require(
    f'"{digest.hexdigest()[:12]}"' in sw or digest.hexdigest()[:12] in sw,
    "sw CACHE_VERSION must embed shell hash " + digest.hexdigest()[:12],
)
require(
    "cairo-700" not in (DOCS / "css/style.css").read_text(encoding="utf-8"),
    "duplicate Cairo 700 claim remains",
)
app = (DOCS / "js/app.js").read_text(encoding="utf-8")
require("escape_html(event.text)" in app, "event text must be escaped")
require("http://" not in index and "https://cdn" not in index, "external CDN in index")
require(not list(DOCS.rglob("HANDOFF.md")), "internal docs leaked into docs/")
if errors:
    print("Site check FAILED:")
    for error in errors:
        print(f"- {error}")
    sys.exit(1)
print("Site check OK: links, demo labels, meta, manifest, SW, XSS sink")

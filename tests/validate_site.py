from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]


class SiteParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.fragments: list[str] = []
        self.assets: list[str] = []
        self.landmarks: set[str] = set()
        self.title = ""
        self.in_title = False
        self.text: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if values.get("id"):
            self.ids.append(values["id"])
        href = values.get("href", "")
        if href.startswith("#") and len(href) > 1:
            self.fragments.append(href[1:])
        if tag == "link" and values.get("rel") in {"stylesheet", "icon"}:
            self.assets.append(href)
        if tag == "script" and values.get("src"):
            self.assets.append(values["src"])
        if tag in {"header", "nav", "main", "footer"}:
            self.landmarks.add(tag)
        if tag == "title":
            self.in_title = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title += data
        self.text.append(data)


def fail(message: str) -> None:
    print(f"FAIL: {message}")
    sys.exit(1)


def luminance(color: str) -> float:
    channels = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in channels]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def contrast(foreground: str, background: str) -> float:
    light, dark = sorted((luminance(foreground), luminance(background)), reverse=True)
    return (light + 0.05) / (dark + 0.05)


def require_contrast(label: str, foreground: str, background: str, minimum: float) -> None:
    ratio = contrast(foreground, background)
    if ratio < minimum:
        fail(f"{label} contrast is {ratio:.2f}:1; expected at least {minimum:.1f}:1")


def main() -> None:
    html_path = ROOT / "index.html"
    html = html_path.read_text(encoding="utf-8")
    parser = SiteParser()
    parser.feed(html)

    if not parser.title.strip() or 'name="description"' not in html:
        fail("document title and description are required")
    if not {"header", "nav", "main", "footer"}.issubset(parser.landmarks):
        fail("semantic landmarks are incomplete")
    if len(parser.ids) != len(set(parser.ids)):
        fail("duplicate element IDs")
    missing = sorted(set(parser.fragments) - set(parser.ids))
    if missing:
        fail(f"broken internal links: {', '.join(missing)}")

    for asset in parser.assets:
        if asset and not asset.startswith(("https://", "http://", "data:")) and not (ROOT / asset).is_file():
            fail(f"missing local asset: {asset}")

    for required in ("hero-canvas", "hero-fallback", "primary-nav", "hello@example.com", "Перед публикацией", "Концепт"):
        if required not in html:
            fail(f"required HTML content or hook missing: {required}")
    if "®" in html:
        fail("do not imply registered trademark status without owner confirmation")
    if 'aria-controls="primary-nav"' not in html or 'aria-expanded="false"' not in html:
        fail("mobile menu must have a text-based accessible label")
        fail("mobile navigation must expose its controlled element and initial state")
    for target_id in ("main", "services", "work", "process", "contact"):
        match = re.search(rf'<(?:main|section)\b[^>]*\bid="{target_id}"[^>]*>', html)
        if not match or 'tabindex="-1"' not in match.group(0):
            fail(f"navigation target must be programmatically focusable: {target_id}")

    if '"three": "https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js"' not in html:
        fail("Three.js must use the pinned 0.188.0 ES module")
    if 'type="importmap"' not in html:
        fail("pinned Three.js import map is missing")

    css = (ROOT / "styles.css").read_text(encoding="utf-8")
    if css.count("{") != css.count("}"):
        fail("CSS braces are unbalanced")
    tokens = dict(re.findall(r"--([\w-]+):\s*(#[0-9a-fA-F]{6})", css))
    for token in ("bg", "surface", "ink", "muted", "lime"):
        if token not in tokens:
            fail(f"missing design token --{token}")
    if luminance(tokens["bg"]) > 0.08:
        fail("page background must remain dark")
    require_contrast("main text", tokens["ink"], tokens["bg"], 4.5)
    require_contrast("muted text", tokens["muted"], tokens["bg"], 4.5)
    require_contrast("accent text", tokens["lime"], tokens["bg"], 4.5)
    for breakpoint in ("max-width: 980px", "max-width: 720px", "max-width: 420px"):
        if breakpoint not in css:
            fail(f"responsive breakpoint missing: {breakpoint}")
    for required in ("@media (prefers-reduced-motion: reduce)", ".js.motion-ready .reveal", ":focus-visible", "safe-area-inset-top", "safe-area-inset-bottom"):
        if required not in css:
            fail(f"required CSS behavior missing: {required}")
    if "transform-style: preserve-3d" not in css:
        fail("project interaction depth treatment is missing")

    js = (ROOT / "script.js").read_text(encoding="utf-8")
    for required in ("aria-expanded", "Escape", "IntersectionObserver", "prefers-reduced-motion", "WebGLRenderer", "ResizeObserver", "visibilitychange", "setPixelRatio", "setAnimationLoop"):
        if required not in js:
            fail(f"required JavaScript behavior missing: {required}")
    if "hero-fallback" not in html or "webgl-ready" not in js or "webgl-failed" not in js:
        fail("WebGL fallback must be explicit")
    if "target.focus({ preventScroll: true })" not in js:
        fail("navigation must move focus to selected section")
    if "focusin" not in js:
        fail("mobile navigation must close when focus leaves it")

    workflow_path = ROOT / ".github" / "workflows" / "quality.yml"
    if not workflow_path.is_file():
        fail("GitHub Actions quality workflow is missing")
    workflow = workflow_path.read_text(encoding="utf-8")
    refs = [
        line.strip().split("@", 1)[1].split("#", 1)[0].strip()
        for line in workflow.splitlines()
        if line.strip().startswith("uses:") and "@" in line
    ]
    if not refs or any(len(ref) != 40 or any(char not in "0123456789abcdef" for char in ref) for ref in refs):
        fail("GitHub Actions must be pinned to full commit SHAs")
    if "permissions:\n  contents: read" not in workflow:
        fail("workflow must use read-only repository permissions")

    print("PASS: semantic structure, links, disclosures, pinned Three.js, contrast, responsive CSS, accessibility, WebGL fallback and CI")


if __name__ == "__main__":
    main()

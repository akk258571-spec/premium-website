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
        self.meta_description = False
        self.title_seen = False
        self.title_depth = 0
        self.title_text = ""
        self.landmarks: set[str] = set()
        self.concept_labels = 0
        self.text_parts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)

        if values.get("id"):
            self.ids.append(values["id"])

        href = values.get("href", "")
        if href.startswith("#") and len(href) > 1:
            self.fragments.append(href[1:])

        if tag == "link" and values.get("rel") == "stylesheet":
            self.assets.append(values.get("href", ""))
        if tag == "script" and values.get("src"):
            self.assets.append(values["src"])
        if tag == "link" and values.get("rel") == "icon":
            self.assets.append(values.get("href", ""))

        if tag == "meta" and values.get("name") == "description" and values.get("content", "").strip():
            self.meta_description = True

        if tag in {"header", "nav", "main", "footer"}:
            self.landmarks.add(tag)

        if tag == "title":
            self.title_seen = True
            self.title_depth += 1

        if tag == "span" and "Концепт" in values.get("aria-label", ""):
            self.concept_labels += 1

    def handle_endtag(self, tag: str) -> None:
        if tag == "title" and self.title_depth:
            self.title_depth -= 1

    def handle_data(self, data: str) -> None:
        if self.title_depth:
            self.title_text += data
        if "Концепт" in data:
            self.concept_labels += 1
        self.text_parts.append(data)


def fail(message: str) -> None:
    print(f"FAIL: {message}")
    sys.exit(1)


def relative_luminance(color: str) -> float:
    channels = [int(color[index:index + 2], 16) / 255 for index in (1, 3, 5)]
    linear = [
        channel / 12.92 if channel <= 0.04045 else ((channel + 0.055) / 1.055) ** 2.4
        for channel in channels
    ]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def contrast_ratio(foreground: str, background: str) -> float:
    lighter, darker = sorted(
        (relative_luminance(foreground), relative_luminance(background)),
        reverse=True,
    )
    return (lighter + 0.05) / (darker + 0.05)


def require_contrast(label: str, foreground: str, background: str, minimum: float) -> None:
    ratio = contrast_ratio(foreground, background)
    if ratio < minimum:
        fail(f"{label} contrast is {ratio:.2f}:1; expected at least {minimum:.1f}:1")


def main() -> None:
    html_path = ROOT / "index.html"
    if not html_path.is_file():
        fail("index.html is missing")

    parser = SiteParser()
    parser.feed(html_path.read_text(encoding="utf-8"))

    if not parser.title_seen or not parser.title_text.strip():
        fail("document title is missing")
    if not parser.meta_description:
        fail("meta description is missing")

    required_landmarks = {"header", "nav", "main", "footer"}
    missing_landmarks = required_landmarks - parser.landmarks
    if missing_landmarks:
        fail(f"missing semantic landmarks: {', '.join(sorted(missing_landmarks))}")

    duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
    if duplicates:
        fail(f"duplicate IDs: {', '.join(duplicates)}")

    known_ids = set(parser.ids)
    broken_fragments = sorted(set(parser.fragments) - known_ids)
    if broken_fragments:
        fail(f"broken internal links: {', '.join(broken_fragments)}")

    for asset in parser.assets:
        if not asset or asset.startswith(("http://", "https://", "data:")):
            continue
        if not (ROOT / asset).is_file():
            fail(f"local asset is missing: {asset}")

    if "Концепт" not in html_path.read_text(encoding="utf-8"):
        fail("portfolio concepts must be clearly labeled")
    if "®" in html_path.read_text(encoding="utf-8"):
        fail("do not imply registered trademark status without owner confirmation")
    visible_text = " ".join(parser.text_parts)
    if "Перед публикацией" not in visible_text or "hello@example.com" not in visible_text:
        fail("the demonstration contact address must be disclosed")

    css = (ROOT / "styles.css").read_text(encoding="utf-8")
    if css.count("{") != css.count("}"):
        fail("CSS braces are unbalanced")
    if "@media (prefers-reduced-motion: reduce)" not in css:
        fail("reduced-motion support is missing")
    if ".js .reveal" not in css:
        fail("reveal animation is not gated behind JavaScript initialization")

    variables = dict(re.findall(r"--([\w-]+):\s*(#[0-9a-fA-F]{6})", css))
    for name in ("bg", "surface", "muted", "lime", "ink"):
        if name not in variables:
            fail(f"missing CSS design token: --{name}")

    require_contrast("muted text on page background", variables["muted"], variables["bg"], 4.5)
    require_contrast("muted text on surface", variables["muted"], variables["surface"], 4.5)
    require_contrast("muted text on project surface", variables["muted"], "#f0f0ea", 4.5)
    require_contrast("footer link hover", variables["lime"], variables["ink"], 4.5)

    heading_match = re.search(
        r"\.hero h1 em,\s*\.intro h2 em,\s*\.contact h2 em\s*\{[^}]*?color:\s*(#[0-9a-fA-F]{6})",
        css,
        re.DOTALL,
    )
    if not heading_match:
        fail("muted display-heading color is missing")
    require_contrast("large muted headings", heading_match.group(1), variables["bg"], 3.0)
    require_contrast("large muted headings on surface", heading_match.group(1), variables["surface"], 3.0)

    contrast_rules = [
        (r"\.intro-content > p\s*\{[^}]*?color:\s*(#[0-9a-fA-F]{6})", "#e9e9e2", 4.5, "intro paragraph"),
        (r"\.service-number\s*\{[^}]*?color:\s*(#[0-9a-fA-F]{6})", variables["bg"], 4.5, "service index"),
        (r"\.process-card > span\s*\{[^}]*?color:\s*(#[0-9a-fA-F]{6})", variables["surface"], 4.5, "process index"),
        (r"\.process-card p\s*\{[^}]*?color:\s*(#[0-9a-fA-F]{6})", variables["surface"], 4.5, "process description"),
        (r"\.visual-index\s*\{[^}]*?color:\s*(#[0-9a-fA-F]{6})", "#cbd4b8", 4.5, "project artwork label"),
        (r"\.art-label\s*\{[^}]*?color:\s*(#[0-9a-fA-F]{6})", "#e7e8df", 4.5, "hero artwork label"),
        (r"\.logo-dot\s*\{[^}]*?color:\s*(#[0-9a-fA-F]{6})", variables["bg"], 4.5, "header logo accent"),
        (r"\.nav a:hover\s*\{[^}]*?color:\s*(#[0-9a-fA-F]{6})", variables["bg"], 4.5, "navigation hover text"),
    ]
    for pattern, background, minimum, label in contrast_rules:
        match = re.search(pattern, css, re.DOTALL)
        if not match:
            fail(f"missing color rule for {label}")
        require_contrast(label, match.group(1), background, minimum)

    js = (ROOT / "script.js").read_text(encoding="utf-8")
    for required in ("aria-expanded", "Escape", "IntersectionObserver", "prefers-reduced-motion"):
        if required not in js:
            fail(f"expected JavaScript behavior is missing: {required}")

    if "focusin" not in js:
        fail("mobile navigation must close when keyboard focus leaves it")
    if "target.focus({ preventScroll: true })" not in js:
        fail("mobile navigation must move focus to the selected section")
    for target_id in ("main", "services", "work", "process", "contact"):
        target_tag = re.search(rf'<(?:main|section)\\b[^>]*\\bid="{target_id}"[^>]*>', html_path.read_text(encoding="utf-8"))
        if not target_tag or 'tabindex="-1"' not in target_tag.group(0):
            fail(f"skip and navigation target must be programmatically focusable: {target_id}")
    html = html_path.read_text(encoding="utf-8")
    if 'aria-controls="primary-nav"' not in html:
        fail("mobile menu button must identify the navigation it controls")
    for breakpoint in ("max-width: 900px", "max-width: 760px", "max-width: 420px"):
        if breakpoint not in css:
            fail(f"responsive breakpoint is missing: {breakpoint}")

    viewport = re.search(r'<meta\s+name="viewport"\s+content="([^"]+)"', html)
    if not viewport or "viewport-fit=cover" not in viewport.group(1):
        fail("viewport must enable safe-area insets on edge-to-edge mobile screens")
    for inset in ("safe-area-inset-top", "safe-area-inset-right", "safe-area-inset-bottom", "safe-area-inset-left"):
        if f"env({inset}," not in css and f"env({inset})" not in css:
            fail(f"layout must respect {inset}")
    mobile_nav = re.search(r"\.js \.nav\s*\{([^}]*)\}", css, re.DOTALL)
    if not mobile_nav or "safe-area-inset-left" not in mobile_nav.group(1) or "safe-area-inset-right" not in mobile_nav.group(1):
        fail("mobile navigation must stay inside horizontal safe areas")
    expected_nav_padding = "padding: 10px max(var(--page-gutter), env(safe-area-inset-right, 0px)) 22px max(var(--page-gutter), env(safe-area-inset-left, 0px));"
    if not mobile_nav or expected_nav_padding not in mobile_nav.group(1):
        fail("mobile navigation must map left and right safe-area insets to the correct sides")
    site_header = re.search(r"\.site-header\s*\{([^}]*)\}", css, re.DOTALL)
    if not site_header or "safe-area-inset-top" not in site_header.group(1):
        fail("sticky header must respect the top safe area")
    site_footer = re.search(r"\.site-footer\s*\{([^}]*)\}", css, re.DOTALL)
    if not site_footer or "safe-area-inset-bottom" not in site_footer.group(1):
        fail("footer must respect the bottom safe area")
    scroll_padding = re.search(r"scroll-padding-top:\s*([^;]+)", css)
    if not scroll_padding or "safe-area-inset-top" not in scroll_padding.group(1):
        fail("anchor scroll offset must include the top safe area")

    enhancement_gate = "if (menuButton && navigation) {\n  root.classList.add(\"js\");\n}"
    if not js.rstrip().endswith(enhancement_gate):
        fail("JavaScript enhancement must be enabled only after initialization")
    base_nav = css.split(".nav {", 1)[1].split("}", 1)[0] if ".nav {" in css else ""
    if "display: flex;" not in base_nav:
        fail("navigation must remain visible without JavaScript")

    workflow_path = ROOT / ".github" / "workflows" / "quality.yml"
    if not workflow_path.is_file():
        fail("GitHub Actions quality workflow is missing")
    workflow = workflow_path.read_text(encoding="utf-8")
    action_refs = [
        line.strip().split("@", 1)[1].split("#", 1)[0].strip()
        for line in workflow.splitlines()
        if line.strip().startswith("uses:") and "@" in line
    ]
    if not action_refs or any(len(ref) != 40 or any(char not in "0123456789abcdef" for char in ref) for ref in action_refs):
        fail("third-party GitHub Actions must be pinned to full commit SHAs")
    if "permissions:\n  contents: read" not in workflow:
        fail("workflow must use read-only repository permissions")

    print("PASS: structure, metadata, landmarks, links, assets, disclosures, CSS, JS and workflow checks")


if __name__ == "__main__":
    main()

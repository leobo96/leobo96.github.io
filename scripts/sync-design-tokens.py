#!/usr/bin/env python3
"""Keep DESIGN.md frontmatter tokens in step with the theme (package theme.css + src/styles/site.css).

the theme is the source of truth. This rewrites the value of each
`colors.light.*`, `colors.dark.*`, `spacing.*` and `size.*` line in the DESIGN.md
frontmatter when the CSS custom property of the same name differs, and
leaves comments and every other line alone. It also rebuilds the `scales:`
frontmatter block (type sizes, leading, tracking, radius, z-index, grid tracks
and the other theme namespaces) from the theme, fails when a `--spacing-*` or
`--size-*` token has no `spacing:` or `size:` line, fails when a class reads the
wrong group (R-size-tokens: a spacing class on a size token or a w-/h- class on
a spacing token), and rebuilds the palette, spacing, size, scales, rules and
responsive tables between the `<!-- design:... -->` markers in the prose.

  python3 scripts/sync-design-tokens.py          # rewrite DESIGN.md
  python3 scripts/sync-design-tokens.py --check  # exit 1 on drift, no write
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# The theme is the shared package plus this site's own tokens; a later value wins.
# DESIGN.md documents only this site's extensions (src/styles/site.css); the
# shared theme is documented in @leobo96/design-system. THEME_NAMES is the whole
# theme (package plus site), used only to tell which group a class reads.
CORE_CSS = (ROOT / "node_modules/@leobo96/design-system/theme.css").read_text()
CSS = (ROOT / "src" / "app" / "styles" / "site.css").read_text()
LEGACY = (ROOT / "src" / "app" / "styles" / "base.css").read_text()
MD_PATH = ROOT / "DESIGN.md"
MD = MD_PATH.read_text()

DECL = re.compile(r"--([a-z0-9-]+):\s*([^;]+?);")


def normalise(value: str) -> str:
    """Drop comments and the line wrapping a formatter may add inside a value."""
    value = re.sub(r"\s*/\*.*?\*/", "", value)
    value = re.sub(r"\s+", " ", value).strip()
    return value.replace("( ", "(").replace(" )", ")")



def top_level_block(selector: str) -> dict[str, str]:
    """Custom properties declared directly in the first `selector { ... }` block."""
    out = {}
    spans = []
    pos = 0
    while (start := CSS.find(selector + " {", pos)) != -1:
        end = CSS.index("\n}", start)
        spans.append(CSS[start:end])
        pos = end
    for m in (m for span in spans for m in DECL.finditer(span)):
        key = re.sub(r"^color-", "", m[1])
        key = re.sub(r"^spacing-(\d+)$", r"space-\1", key)
        key = re.sub(r"^spacing-([a-z][a-z0-9-]*)$", r"\1", key)
        key = re.sub(r"^size-(\d+)$", r"size-\1", key)
        key = re.sub(r"^size-([a-z][a-z0-9-]*)$", r"\1", key)
        out[key] = normalise(m[2])
    return out


light = top_level_block("@theme static")
dark = top_level_block('[data-theme="dark"]')
# Dark inherits whatever it does not redeclare.
dark_effective = {**light, **dark}


# --- Scales: every non-colour, non-spacing theme namespace, generated ---------
# (group, token prefix or None, explicit keys or None)
SCALE_GROUPS = [
    ("text", "text-", None),
    ("leading", "leading-", None),
    ("tracking", "tracking-", None),
    ("font-weight", "font-weight-", None),
    ("radius", "radius-", None),
    ("container", "container-", None),
    ("aspect", "aspect-", None),
    ("shadow", "shadow-", None),
    ("z-index", "z-index-", None),
    ("opacity", "opacity-", None),
    ("scale", "scale-", None),
    ("outline-offset", "outline-offset-", None),
    ("underline-offset", "text-underline-offset-", None),
    ("underline-thickness", "underline-thickness-", None),
    ("vertical-align", "vertical-align-", None),
    ("duration", "transition-duration-", None),
    ("transition-property", "transition-property-", None),
    ("animation-delay", "animation-delay-", None),
    ("grid-columns", "grid-template-columns-", None),
    ("grid-areas", "grid-areas-", None),
    (
        "mixed-colours",
        None,
        [
            "color-border-portrait", "color-border-dots", "color-border-hover",
            "color-border-on-dark-strong", "color-text-on-dark-muted",
            "color-text-on-dark-soft", "color-text-footer-note", "color-scrollbar-thumb",
        ],
    ),
]
RAW = {}
for _blk in re.finditer(r"@theme static \{(.*?)\n\}", CSS, flags=re.S):
    RAW.update({m[1]: normalise(m[2]) for m in DECL.finditer(_blk[1])})


def scale_groups() -> list[tuple[str, list[tuple[str, str]]]]:
    out = []
    for group, prefix, keys in SCALE_GROUPS:
        rows = []
        for name, value in RAW.items():
            if keys is not None:
                if name in keys:
                    rows.append((name.removeprefix("color-"), value))
            elif name.startswith(prefix):
                key = name[len(prefix):]
                if group == "text" and not key.isdigit():
                    continue
                rows.append((key, value))
        out.append((group, rows))
    return out


def scales_block() -> str:
    lines = ["scales:"]
    for group, rows in scale_groups():
        lines.append(f"  {group}:")
        for key, value in rows:
            lines.append(f"    {key}: {json.dumps(value)}")
    return "\n".join(lines)


def scales_table() -> str:
    rows = ["| Group | Token | Value |", "|---|---|---|"]
    for group, items in scale_groups():
        for key, value in items:
            rows.append(f"| {group} | `{key}` | `{value}` |")
    return "\n".join(rows)


def with_scales(front: str) -> str:
    block = scales_block()
    lines = front.split("\n")
    if "scales:" in lines:
        a = lines.index("scales:")
        b = a + 1
        while b < len(lines) and (not lines[b] or lines[b].startswith(" ")):
            b += 1
        lines[a:b] = block.split("\n")
    else:
        i = lines.index("breakpoints:")
        lines[i:i] = block.split("\n")
    return "\n".join(lines)


fm_end = MD.index("\n---", 4)
front, rest = MD[:fm_end], MD[fm_end:]

changes: list[str] = []
section = None  # ("colors", "light") | ("colors", "dark") | ("spacing", None)
out = []
for line in front.split("\n"):
    if re.match(r"^colors:", line):
        section = ("colors", None)
    elif re.match(r"^spacing:", line):
        section = ("spacing", None)
    elif re.match(r"^size:", line):
        section = ("size", None)
    elif re.match(r"^[a-z]", line):
        section = None
    elif section and section[0] == "colors" and re.match(r"^  (light|dark):", line):
        section = ("colors", line.strip()[:-1])
    elif section and section[0] == "colors" and re.match(r"^  roles:", line):
        section = None

    m = re.match(r'^(\s+)([a-z0-9-]+):(\s+)("?)([^"#]*?)("?)(\s*(?:#.*)?)$', line)
    if section and m:
        indent, key, gap, q1, val, q2, tail = m.groups()
        deep = len(indent) == (4 if section[0] == "colors" else 2)
        source = None
        if section[0] == "colors" and deep:
            source = light if section[1] == "light" else dark_effective
        elif section[0] in ("spacing", "size") and deep:
            source = light
        want = source.get(key) if source else None
        # Only sync plain literal values (oklch colours, lengths), not refs.
        plain = want is not None and not want.startswith("var(")
        if plain and val.strip() != want and (
            val.strip().startswith("oklch") or re.fullmatch(r"\d+(\.\d+)?px", val.strip())
        ):
            changes.append(f"{section[0]}.{section[1] or ''}.{key}: {val.strip()} -> {want}")
            line = f"{indent}{key}:{gap}{q1}{want}{q2}{tail}"
    out.append(line)

new = with_scales("\n".join(out)) + rest


# --- Generated tables -------------------------------------------------------
LINE = re.compile(r'^(\s+)([a-z0-9-]+):\s+"?([^"#]*?)"?\s*(?:#\s*(.*))?$')


def section_rows(text: str, header: str, indent: int) -> dict[str, tuple[str, str]]:
    """key -> (value, comment) for the lines directly under `header`."""
    rows: dict[str, tuple[str, str]] = {}
    inside = False
    for line in text.split("\n"):
        if line.rstrip() == header:
            inside = True
            continue
        if inside:
            if line and not line.startswith(" " * indent):
                break
            m = LINE.match(line)
            if m and len(m[1]) == indent:
                rows[m[2]] = (m[3].strip(), (m[4] or "").strip())
    return rows


def first_clause(comment: str) -> str:
    return re.split(r"[;(]", comment)[0].strip(" ,")


def palette_table(text: str) -> str:
    lt = section_rows(text, "  light:", 4)
    dk = section_rows(text, "  dark:", 4)
    rows = ["| Token | Light | Dark |", "|---|---|---|"]
    for key, (value, comment) in lt.items():
        if not value.startswith("oklch"):
            continue
        name = first_clause(comment)
        light = f"`{value}`" + (f"<br>{name}" if name else "")
        if key in dk:
            dv, dc = dk[key]
            dname = first_clause(dc)
            dark = f"`{dv}`" + (f"<br>{dname}" if dname else "")
        else:
            dark = "same as light"
        rows.append(f"| `{key}` | {light} | {dark} |")
    return "\n".join(rows)


def spacing_table(text: str, header: str = "spacing:") -> str:
    sp = section_rows(text, header, 2)
    rows = ["| Token | Value |", "|---|---|"]
    for key, (value, _comment) in sp.items():
        rows.append(f"| `{key}` | {value} |")
    return "\n".join(rows)


def json_items(text: str, header: str) -> list[dict]:
    """Items of a list under `header`, one JSON object per line: `  - {"k": "v"}`."""
    items, inside = [], False
    for line in text.split("\n"):
        if line.rstrip() == header:
            inside = True
            continue
        if inside:
            m = re.match(r"^\s+- (\{.*\})\s*$", line)
            if m:
                items.append(json.loads(m[1]))
            elif line and not line.startswith(" "):
                break
    return items


def rules_table(text: str) -> str:
    rows = ["| ID | Rule | Applies to |", "|---|---|---|"]
    for r in json_items(text, "rules:"):
        rows.append(f"| `{r['id']}` | {r['rule']} | {r['applies']} |")
    return "\n".join(rows)


def responsive_table(text: str) -> str:
    rows = ["| Viewport | What changes |", "|---|---|"]
    for r in json_items(text, "responsive:"):
        rows.append(f"| {r['at']} | {r['change']} |")
    return "\n".join(rows)


def fill(doc: str, name: str, table: str) -> str:
    start, end = f"<!-- design:{name} -->", f"<!-- /design:{name} -->"
    if start not in doc:
        return doc
    a, b = doc.index(start) + len(start), doc.index(end)
    return doc[:a] + "\n" + table + "\n" + doc[b:]


_fm_end = new.index("\n---", 4)
_front = new[:_fm_end]
new = fill(new, "palette", palette_table(_front))
new = fill(new, "spacing", spacing_table(_front))
new = fill(new, "size", spacing_table(_front, "size:"))
new = fill(new, "scales", scales_table())
new = fill(new, "rules", rules_table(_front))
new = fill(new, "responsive", responsive_table(_front))
if new != MD and not changes:
    changes.append("generated tables out of date")

# --- Spacing literals ---------------------------------------------------------
SPACING_DECL = re.compile(
    r"(?<![-\w])((?:padding|margin|gap|row-gap|column-gap)"
    r"(?:-(?:top|bottom|left|right|block|inline)(?:-(?:start|end))?)?)\s*:\s*([^;{}]+);"
)


def spacing_literals() -> list[str]:
    """Spacing declarations that still hold a px literal (R-spacing-scale)."""
    masked = re.sub(r"/\*.*?\*/", lambda m: re.sub(r"[^\n]", " ", m[0]), LEGACY, flags=re.S)
    bad = []
    for m in SPACING_DECL.finditer(masked):
        for lit in re.findall(r"(?<![\w.-])-?\d*\.?\d+px\b", m[2]):
            if abs(float(lit[:-2])) >= 2:
                line = masked.count("\n", 0, m.start()) + 1
                bad.append(f"base.css:{line} {m[1]}: {m[2].strip()}")
                break
    return bad


def type_overrides() -> list[str]:
    """Typography call sites that pass size, weight or colour (R-type-roles)."""
    bad = []
    for f in sorted(Path("src").rglob("*.tsx")):
        if f.name == "Typography.tsx":
            continue
        text = f.read_text()
        for m in re.finditer(r"<Typography\b[^>]*>", text, flags=re.S):
            if re.search(r"\b(size|weight|colorScheme)=", m[0]):
                bad.append(f"{f}:{text.count(chr(10), 0, m.start()) + 1} Typography passes size, weight or colorScheme")
    return bad


def _doc_key(name: str) -> str:
    key = re.sub(r"^spacing-(\d+)$", r"space-\1", name)
    key = re.sub(r"^spacing-([a-z][a-z0-9-]*)$", r"\1", key)
    key = re.sub(r"^size-(\d+)$", r"size-\1", key)
    return re.sub(r"^size-([a-z][a-z0-9-]*)$", r"\1", key)


def undocumented_tokens() -> list[str]:
    """`--spacing-*` / `--size-*` tokens in the theme with no line in DESIGN.md."""
    out = []
    for group in ("spacing", "size"):
        documented = set(section_rows(_front, f"{group}:", 2))
        for name in RAW:
            if name.startswith(group + "-") and _doc_key(name) not in documented:
                out.append(f"{group}.{_doc_key(name)}: in the theme, missing from DESIGN.md {group}")
    return out


# --- R-size-tokens: spacing classes read spacing tokens, size classes size tokens ---
THEME_NAMES = set(RAW) | {m[1] for m in DECL.finditer(CORE_CSS)}
SPACING_NAMES = {n[len("spacing-"):] for n in THEME_NAMES if n.startswith("spacing-")}
SIZE_NAMES = {n[len("size-"):] for n in THEME_NAMES if n.startswith("size-")}
SIZING_UTIL = r"(?:w|h|min-w|min-h|max-w|max-h|size)"
SPACING_UTIL = (
    r"(?:p[xytrblse]?|m[xytrblse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|right|bottom|left|start|end"
    r"|scroll-(?:m|p)[xytrblse]?|translate-[xy])"
)
SIZING_CLASS = re.compile(rf"^-?{SIZING_UTIL}-(.+?)!?$")
SPACING_CLASS = re.compile(rf"^-?{SPACING_UTIL}-(.+?)!?$")
SIZING_PROP = re.compile(r"(?<![-\w])(?:min-|max-)?(?:width|height)\s*:\s*([^;{}]+);")
SPACING_PROP = re.compile(
    r"(?<![-\w])(?:padding|margin|gap|row-gap|column-gap|inset|top|right|bottom|left)(?:-[a-z-]+)?\s*:\s*([^;{}]+);"
)


def size_token_mixups() -> list[str]:
    """A size class on a spacing token, a spacing class on a size token (R-size-tokens)."""
    bad = []
    literal = re.compile(r'"([^"\n]*)"|`([^`]*)`')
    for f in sorted(Path("src").rglob("*.ts*")):
        if f.name == "routeTree.gen.ts":
            continue
        text = f.read_text()
        for m in literal.finditer(text):
            body = re.sub(r"\$\{[^{}]*\}", " ", m[1] if m[1] is not None else m[2])
            for word in body.split():
                cls = word.split(":")[-1]
                line = text.count("\n", 0, m.start()) + 1
                sizing = SIZING_CLASS.match(cls)
                if sizing:
                    value = sizing[1]
                    if value.startswith("size-"):
                        if value[5:] not in SIZE_NAMES:
                            bad.append(f"{f}:{line} {word}: no --size-{value[5:]} token")
                    elif value in SPACING_NAMES:
                        bad.append(f"{f}:{line} {word}: size class reads --spacing-{value}; use {cls.rsplit('-' + value, 1)[0]}-size-<name>")
                    continue
                spacing = SPACING_CLASS.match(cls)
                if spacing:
                    value = spacing[1]
                    if value.startswith("size-") or (value in SIZE_NAMES and value not in SPACING_NAMES):
                        bad.append(f"{f}:{line} {word}: spacing class on a size token")
    for name in ("site.css", "base.css"):
        css = re.sub(r"/\*.*?\*/", "", (ROOT / "src/app/styles" / name).read_text(), flags=re.S)
        for m in SIZING_PROP.finditer(css):
            if "var(--spacing-" in m[1]:
                bad.append(f"{name}: width or height reads a spacing token: {m[0].strip()}")
        for m in SPACING_PROP.finditer(css):
            if "var(--size-" in m[1]:
                bad.append(f"{name}: spacing property reads a size token: {m[0].strip()}")
    return bad


_literals = spacing_literals() + type_overrides() + undocumented_tokens()
_mixups = size_token_mixups()

if changes:
    print("\n".join(changes))
if "--check" in sys.argv:
    if _literals:
        print("\n".join(_literals))
        print(f"R-spacing-scale / R-type-roles: {len(_literals)} finding(s); use var(--spacing-N) and Typography roles")
    if _mixups:
        print("\n".join(_mixups))
        print(f"R-size-tokens: {len(_mixups)} finding(s); sizing classes take --size-*, spacing classes take --spacing-*")
    if changes or _literals or _mixups:
        if changes:
            print(f"DRIFT: {len(changes)} token(s) differ from the theme")
        sys.exit(1)
    print("DESIGN.md tokens match the theme")
elif changes:
    MD_PATH.write_text(new)
    print(f"updated {len(changes)} token(s)")
else:
    print("no drift")

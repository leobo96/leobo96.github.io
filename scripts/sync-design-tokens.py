#!/usr/bin/env python3
"""Keep DESIGN.md frontmatter tokens in step with src/styles/marginalia.css.

marginalia.css is the source of truth. This rewrites the value of each
`colors.light.*`, `colors.dark.*` and `spacing.*` line in the DESIGN.md
frontmatter when the CSS custom property of the same name differs, and
leaves comments and every other line alone. It also rebuilds the `scales:`
frontmatter block (type sizes, leading, tracking, radius, z-index, grid tracks
and the other theme namespaces) from the theme, fails when a `--spacing-*` token
has no `spacing:` line, and rebuilds the palette, spacing, scales, rules and
responsive tables between the `<!-- design:... -->` markers in the prose.

  python3 scripts/sync-design-tokens.py          # rewrite DESIGN.md
  python3 scripts/sync-design-tokens.py --check  # exit 1 on drift, no write
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSS = (ROOT / "src/styles/marginalia.css").read_text()
LEGACY = (ROOT / "src/styles/base.css").read_text()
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
    start = CSS.index(selector + " {")
    end = CSS.index("\n}", start)
    out = {}
    for m in DECL.finditer(CSS[start:end]):
        key = re.sub(r"^color-", "", m[1])
        key = re.sub(r"^spacing-(\d+)$", r"space-\1", key)
        key = re.sub(r"^spacing-([a-z][a-z0-9-]*)$", r"\1", key)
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
_theme = CSS[CSS.index("@theme static {") :]
_theme = _theme[: _theme.index("\n}")]
RAW = {m[1]: normalise(m[2]) for m in DECL.finditer(_theme)}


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
        elif section[0] == "spacing" and deep:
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


def spacing_table(text: str) -> str:
    sp = section_rows(text, "spacing:", 2)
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


def undocumented_spacing() -> list[str]:
    """`--spacing-*` tokens in the theme with no `spacing:` line in DESIGN.md."""
    documented = set(section_rows(_front, "spacing:", 2))
    return [
        f"spacing.{key}: in marginalia.css, missing from DESIGN.md spacing"
        for key in light
        if key not in documented and _is_spacing(key)
    ]


_SPACING_KEYS = {
    re.sub(r"^spacing-(\d+)$", r"space-\1", re.sub(r"^spacing-([a-z][a-z0-9-]*)$", r"\1", n))
    for n in RAW
    if n.startswith("spacing-")
}


def _is_spacing(key: str) -> bool:
    return key in _SPACING_KEYS


_literals = spacing_literals() + type_overrides() + undocumented_spacing()

if changes:
    print("\n".join(changes))
if "--check" in sys.argv:
    if _literals:
        print("\n".join(_literals))
        print(f"R-spacing-scale / R-type-roles: {len(_literals)} finding(s); use var(--spacing-N) and Typography roles")
    if changes or _literals:
        if changes:
            print(f"DRIFT: {len(changes)} token(s) differ from marginalia.css")
        sys.exit(1)
    print("DESIGN.md tokens match marginalia.css")
elif changes:
    MD_PATH.write_text(new)
    print(f"updated {len(changes)} token(s)")
else:
    print("no drift")

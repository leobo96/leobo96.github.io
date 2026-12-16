#!/usr/bin/env python3
"""Keep DESIGN.md frontmatter tokens in step with src/styles/marginalia.css.

marginalia.css is the source of truth. This rewrites the value of each
`colors.light.*`, `colors.dark.*` and `spacing.*` line in the DESIGN.md
frontmatter when the CSS custom property of the same name differs, and
leaves comments and every other line alone.

  python3 scripts/sync-design-tokens.py          # rewrite DESIGN.md
  python3 scripts/sync-design-tokens.py --check  # exit 1 on drift, no write
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSS = (ROOT / "src/styles/marginalia.css").read_text()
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
    return {m[1]: normalise(m[2]) for m in DECL.finditer(CSS[start:end])}


light = top_level_block(":root")
dark = top_level_block('[data-theme="dark"]')
# Dark inherits whatever it does not redeclare.
dark_effective = {**light, **dark}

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

new = "\n".join(out) + rest
if changes:
    print("\n".join(changes))
if "--check" in sys.argv:
    if changes:
        print(f"DRIFT: {len(changes)} token(s) differ from marginalia.css")
        sys.exit(1)
    print("DESIGN.md tokens match marginalia.css")
elif changes:
    MD_PATH.write_text(new)
    print(f"updated {len(changes)} token(s)")
else:
    print("no drift")

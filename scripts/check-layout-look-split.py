#!/usr/bin/env python3
"""R-layout-look-split and R-text-via-typography.

Layout (display, flex, grid, gap, padding, margin, sizing, position, inset,
scroll-margin, grid placement and areas, alignment) is declared through the
`Box`, `Stack` and `Grid` primitives in src/components/layout/ as typed props.
Look (colour, border, background, shadow, radius, opacity, transition, filter,
hover/focus/dark states, animation, print) is a separate look: `className` on a native element, `look` on a primitive.
Text (size, font, leading, tracking, case, italic, decoration, text colour,
alignment, wrapping) belongs to the Typography roles.

Fails when a class string in src/**/*.ts(x) outside src/components/layout/
holds a layout class, or outside src/components/Typography.tsx holds a text class.

  python3 scripts/check-layout-look-split.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LAYOUT_DIR = ROOT / "src" / "components" / "layout"
TYPOGRAPHY = ROOT / "src" / "components" / "Typography.tsx"
# Look recipes (`<Component>.looks.ts`, tailwind-variants `tv({...})`): every string
# value in them is a class string, even a lone token; an object key is not.
def is_looks(path: Path) -> bool:
    return path.name.endswith(".looks.ts")


LITERAL = re.compile(r'"([^"\n]*)"|`([^`]*)`')
INTERPOLATION = re.compile(r"\$\{[^{}]*\}")
CLASSISH = re.compile(r"^[!a-zA-Z0-9:/\-_.*&()@]+!?$")
# `className=` followed by a string, a template or a `{...}` expression.
CLASSNAME_ATTR = re.compile(r"className=(?:\{|\"|`)")

LAYOUT = re.compile(
    r"^(?:"
    r"block|inline|inline-block|inline-flex|inline-grid|flex|grid|hidden|contents|flow-root"
    r"|flex-[a-z0-9]+|grid-(?:cols|rows|flow)-.+|(?:auto-cols|auto-rows)-.+"
    r"|(?:col|row)(?:-span|-start|-end)?-.+|areas?-.+"
    r"|(?:gap|gap-x|gap-y|space-x|space-y)-.+"
    r"|-?(?:p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me)-.+"
    r"|-?scroll-(?:m|p)[trblxyse]?-.+"
    r"|(?:w|h|size|min-w|min-h|max-w|max-h)-.+"
    r"|static|relative|absolute|fixed|sticky"
    r"|-?(?:inset|inset-x|inset-y|top|right|bottom|left|start|end)-.+"
    r"|order-.+|(?:self|justify|justify-items|justify-self|items|place-content|place-items|place-self)-.+"
    r"|content-(?:start|center|end|between|around|evenly|stretch|baseline|normal)"
    r"|shrink(?:-.+)?|grow(?:-.+)?|basis-.+"
    r"|mark-size"
    r")$"
)
TEXT = re.compile(
    r"^(?:"
    r"text-.+|font-.+|leading-.+|tracking-.+"
    r"|uppercase|lowercase|capitalize|italic|not-italic"
    r"|underline|no-underline|decoration-.+|underline-thickness-.+|underline-offset-.+"
    r"|whitespace-.+"
    r")$"
)


def utility(token: str) -> str:
    """The class without variants and without the important marker."""
    base = token.rsplit(":", 1)[-1]
    return base.strip("!")


def attr_end(text: str, start: int) -> int:
    """End of the value that starts at `start` (after `className=`): a string, or a balanced {...}."""
    if text[start] in "\"`":
        return text.find(text[start], start + 1) + 1
    depth, i, quote = 0, start, ""
    while i < len(text):
        c = text[i]
        if quote:
            if c == "\\":
                i += 1
            elif c == quote:
                quote = ""
        elif c in "\"'`":
            quote = c
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return i + 1
        i += 1
    return len(text)


def class_strings(text: str, base: int = 1, every_literal: bool = False):
    """Yield (line, tokens) for each class string in a TSX/TS file.

    A literal is a class string inside a `className=` value, or anywhere else when it
    reads as one: several tokens, or a variant (`max-rail:flex`). A lone `"flex"` in a
    layout prop (`display="flex"`) is a prop value, not a class.
    """
    attr_spans = [
        (m.end() - 1, attr_end(text, m.end() - 1) if m[0].endswith("{") else attr_end(text, m.end() - 1))
        for m in CLASSNAME_ATTR.finditer(text)
    ]
    for m in LITERAL.finditer(text):
        raw = m[1] if m[1] is not None else m[2]
        for inner in INTERPOLATION.findall(raw):
            yield from class_strings(inner[2:-1], base=base - 1 + text.count("\n", 0, m.start()) + 1)
        body = INTERPOLATION.sub(" ", raw)
        tokens = body.split()
        if not tokens or not all(CLASSISH.match(t) for t in tokens):
            continue
        if every_literal and text[m.end():].lstrip().startswith(":"):
            continue  # an object key (a slot or variant name), not a class string
        in_attr = any(s <= m.start() < e for s, e in attr_spans)
        looks_like_classes = len(tokens) > 1 or any(":" in t for t in tokens)
        if in_attr or looks_like_classes or every_literal:
            yield base - 1 + text.count("\n", 0, m.start()) + 1, tokens


def findings(path: Path) -> list[str]:
    text = path.read_text()
    in_layout = LAYOUT_DIR in path.parents
    is_typography = path == TYPOGRAPHY
    out = []
    for line, tokens in class_strings(text, every_literal=is_looks(path)):
        for token in tokens:
            name = utility(token)
            if not in_layout and LAYOUT.match(name):
                out.append(f"{path.relative_to(ROOT)}:{line} layout class in className: {token}")
            if not is_typography and TEXT.match(name):
                out.append(f"{path.relative_to(ROOT)}:{line} text class outside Typography: {token}")
    return out


bad = []
for f in sorted((ROOT / "src").rglob("*.ts*")):
    if f.name != "routeTree.gen.ts":
        bad += findings(f)

if bad:
    print("\n".join(bad))
    layout = sum("layout class" in b for b in bad)
    print(
        f"R-layout-look-split / R-text-via-typography: {layout} layout and "
        f"{len(bad) - layout} text class(es) outside their owners"
    )
    sys.exit(1)
print("Layout and look are split; text goes through Typography")

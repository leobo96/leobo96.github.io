#!/usr/bin/env python3
"""R-no-component-classname: `className` lives only on native HTML elements.

A component takes no `className`, no `look` or `layout` prop carrying class strings, and
no prop that masks one utility (`mb`, `gap`, `w`, `display`...). Spacing a component
means wrapping it in an element that carries the classes. Fails, in src/**/*.tsx, on:

  1. a `className`/`class`/`look`/`layout`/utility-named key in a props type or interface,
  2. `className=` on a capitalised JSX tag (`<Foo className="x">`),
  3. `className` destructured in a component's params (`({ className, ...rest })`),
  4. a utility-named or `look`/`layout` attribute on a capitalised JSX tag (`<Foo mb={8}>`).

  python3 scripts/check-no-component-classname.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# Tags that are primitive wrappers around native HTML elements (only add safety
# attributes or similar, no layout logic). `className` on these is treated like
# `className` on a native element.
PRIMITIVE_TAGS = {"ExternalLink"}
# A design-system variant that shares a utility's name: CardGrid's `columns` is
# how many cards sit in a row, not a class.
VARIANT_PROPS = {("CardGrid", "columns")}

SKIP = {"routeTree.gen.ts"}
# Typography renders the element held in `Tag` and is the one place that writes a
# native element's className from a role.
NATIVE_TAG = {
    ROOT / "src" / "modules" / "_shared" / "ui" / "typography" / "Typography.tsx": "Tag",
    ROOT / "src" / "modules" / "_shared" / "ui" / "external-link" / "ExternalLink.tsx": "ExternalLink",
}

# A prop named after a class, or after one utility (a masked class).
CLASS_PROPS = {"className", "class", "classes", "look", "layout"}
UTILITY_PROPS = {
    "m", "mx", "my", "mt", "mr", "mb", "ml", "p", "px", "py", "pt", "pr", "pb", "pl",
    "gap", "gapX", "gapY", "w", "h", "minW", "minH", "maxW", "maxH", "size", "display",
    "position", "align", "justify", "alignSelf", "justifySelf", "justifyItems", "direction",
    "wrap", "flex", "flexShrink", "col", "row", "area", "areas", "columns", "scrollMt",
    "top", "right", "bottom", "left", "color", "bg", "radius", "shadow", "opacity",
}
MASKING = CLASS_PROPS | UTILITY_PROPS

COMMENT = re.compile(r"/\*.*?\*/|(?<![:\"'`\w])//[^\n]*", re.S)
CAP_TAG = re.compile(r"<([A-Z][\w.]*)(?=[\s/>])")
DESTRUCTURED = re.compile(r"[{,]\s*className\s*(?:[,}=:]|\s*$)", re.M)
TYPE_BLOCK = re.compile(r"\b(?:type\s+\w+(?:<[^=]*>)?\s*=|interface\s+\w+[^{]*)\s*(?=\{)|\}\s*:\s*(?=\{)|\b[A-Z]\w*Props\s*&\s*(?=\{)|&\s*(?=\{)")


def blank_comments(text: str) -> str:
    """Comments become spaces, keeping offsets and line numbers."""
    return COMMENT.sub(lambda m: re.sub(r"[^\n]", " ", m[0]), text)


def balanced(text: str, start: int, open_ch: str = "{", close_ch: str = "}") -> int:
    """Index just after the bracket that closes the one at `start`."""
    depth, quote, i = 0, "", start
    while i < len(text):
        c = text[i]
        if quote:
            if c == "\\":
                i += 1
            elif c == quote:
                quote = ""
        elif c in "\"'`":
            quote = c
        elif c == open_ch:
            depth += 1
        elif c == close_ch:
            depth -= 1
            if depth == 0:
                return i + 1
        i += 1
    return len(text)


def tag_attr_names(text: str, start: int) -> list[tuple[str, int]]:
    """Top-level attribute names of the tag whose attributes start at `start`."""
    names, depth, quote, i = [], 0, "", start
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
        elif depth == 0 and c == ">":
            break
        elif depth == 0 and (text[i - 1].isspace()) and (c.isalpha() or c == "_"):
            m = re.match(r"[\w$-]+", text[i:])
            if m and text[i + len(m[0]) :].lstrip().startswith("="):
                names.append((m[0], i))
                i += len(m[0])
                continue
        i += 1
    return names


def top_level_keys(block: str) -> list[tuple[str, int]]:
    """Keys at depth 1 of a `{...}` text."""
    keys, depth, quote, i = [], 0, "", 0
    while i < len(block):
        c = block[i]
        if quote:
            if c == "\\":
                i += 1
            elif c == quote:
                quote = ""
        elif c in "\"'`":
            quote = c
        elif c in "{[(":
            depth += 1
        elif c in "}])":
            depth -= 1
        elif depth == 1 and (c.isalpha() or c == "_") and not (block[i - 1].isalnum() or block[i - 1] == "_"):
            m = re.match(r"(\w+)\??\s*:", block[i:])
            if m:
                keys.append((m[1], i))
                i += len(m[1])
                continue
        i += 1
    return keys


def findings(path: Path) -> list[str]:
    text = blank_comments(path.read_text())
    rel = path.relative_to(ROOT)
    out = []

    def line(pos: int) -> int:
        return text.count("\n", 0, pos) + 1

    for m in TYPE_BLOCK.finditer(text):
        b = m.end()
        if b >= len(text) or text[b] != "{":
            continue
        block = text[b : balanced(text, b)]
        for key, off in top_level_keys(block):
            if key in MASKING:
                out.append(f"{rel}:{line(b + off)} props type declares `{key}`: a class or a masked utility")
    for m in CAP_TAG.finditer(text):
        if m[1] in PRIMITIVE_TAGS:
            continue
        exempt_tag = None
        for native_path, tag_name in NATIVE_TAG.items():
            if path == native_path or path.name == native_path.name:
                exempt_tag = tag_name
                break
        if exempt_tag and m[1] == exempt_tag:
            continue
        for name, off in tag_attr_names(text, m.end()):
            if name == "className":
                out.append(f"{rel}:{line(off)} className= on component <{m[1]}>")
            elif name in MASKING and (m[1], name) not in VARIANT_PROPS:
                out.append(f"{rel}:{line(off)} `{name}=` on component <{m[1]}>: a class or a masked utility")
    for m in DESTRUCTURED.finditer(text):
        out.append(f"{rel}:{line(m.start())} className destructured in a component's params")
    return out


bad = []
for f in sorted((ROOT / "src").rglob("*.tsx")):
    if f.name not in SKIP:
        bad += findings(f)

if bad:
    print("\n".join(bad))
    print(
        f"R-no-component-classname: {len(bad)} finding(s); wrap the component in an element "
        "that carries the classes, or expose a real variant"
    )
    sys.exit(1)
print("className lives only on native elements; components take no class or masked utility prop")

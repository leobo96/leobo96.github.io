#!/usr/bin/env python3
"""R-variants-tailwind-variants: a `tv()` variant key names a state or style, never a utility.

A variant such as `mb`, `gap`, `w` or `className` is a masked class: the call site would be
choosing a utility through the recipe. Fails on a variant key, in any `tv({...})` call under
src, that is a utility name.

  python3 scripts/check-variant-names.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
UTILITIES = {
    "m", "mx", "my", "mt", "mr", "mb", "ml", "p", "px", "py", "pt", "pr", "pb", "pl",
    "gap", "gapX", "gapY", "w", "h", "minW", "minH", "maxW", "maxH", "display",
    "position", "align", "justify", "direction", "wrap", "flex", "flexShrink", "col",
    "row", "area", "areas", "columns", "scrollMt", "top", "right", "bottom", "left",
    "className", "class", "classes", "look", "layout",
}
TV_CALL = re.compile(r"\btv\(")
VARIANTS = re.compile(r"\bvariants\s*:\s*\{")


def balanced(text: str, start: int, open_ch: str, close_ch: str) -> int:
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


def variant_keys(block: str) -> list[tuple[str, int]]:
    """Keys at depth 1 of the `{...}` text of a `variants` object."""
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
            m = re.match(r"(\w+)\s*:", block[i:])
            if m:
                keys.append((m[1], i))
                i += len(m[1])
                continue
        i += 1
    return keys


bad = []
for path in sorted((ROOT / "src").rglob("*.ts*")):
    text = path.read_text()
    for call in TV_CALL.finditer(text):
        end = balanced(text, call.end() - 1, "(", ")")
        for v in VARIANTS.finditer(text, call.end(), end):
            open_at = v.end() - 1
            block = text[open_at : balanced(text, open_at, "{", "}")]
            for key, off in variant_keys(block):
                if key in UTILITIES:
                    line = text.count("\n", 0, open_at + off) + 1
                    bad.append(f"{path.relative_to(ROOT)}:{line} tv variant `{key}` is named after a utility")

if bad:
    print("\n".join(bad))
    print(f"R-variants-tailwind-variants: {len(bad)} utility-named variant(s); name the state or style")
    sys.exit(1)
print("tv() variants are named by meaning")

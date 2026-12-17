#!/usr/bin/env python3
"""R-no-component-classname: components take no `className`.

Container styling goes on a wrapper element around the component, or on a closed
variant prop (`look`, the result of a `tv()` recipe call in `<Component>.looks.ts`).
Native elements (div, li, a, span...) keep `className` for look only. Fails, in
src/**/*.tsx, on:

  1. a `className` key in a props type or interface (`className?: string`),
  2. `className=` on a capitalised JSX tag (`<Box className="x">`),
  3. `className` destructured in a component's params (`({ className, ...rest })`),
  4. a `look=` given a string, template or array literal: a look is a recipe call.

  python3 scripts/check-no-component-classname.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = {"routeTree.gen.ts"}
# The polymorphic primitives render a native element held in `Tag` and are the only
# place that writes its className (layout + role + look from the closed tables).
NATIVE_TAG = {ROOT / "src/components/layout/Box.tsx", ROOT / "src/components/Typography.tsx"}

COMMENT = re.compile(r"/\*.*?\*/|(?<![:\"'`\w])//[^\n]*", re.S)
CAP_TAG = re.compile(r"<([A-Z][\w.]*)(?=[\s/>])")
KEY = re.compile(r"\bclassName\s*\??\s*:")
# `look=` followed by a string, a template, an array or a `{"..."}` literal.
LOOK_LITERAL = re.compile(r"\blook=(?:\{\s*)?[\"`'\[]")
DESTRUCTURED = re.compile(r"[{,]\s*className\s*(?:[,}=:]|\s*$)", re.M)


def blank_comments(text: str) -> str:
    """Comments become spaces, keeping offsets and line numbers."""
    return COMMENT.sub(lambda m: re.sub(r"[^\n]", " ", m[0]), text)


def tag_attrs_with_classname(text: str, start: int) -> bool:
    """Whether the tag whose attributes start at `start` has a top-level `className` attribute."""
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
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
        elif depth == 0 and c == ">":
            return False
        elif depth == 0 and text.startswith("className", i) and not (text[i - 1].isalnum() or text[i - 1] in "_$-"):
            tail = text[i + 9 :].lstrip()
            if tail.startswith("="):
                return True
        i += 1
    return False


def findings(path: Path) -> list[str]:
    text = blank_comments(path.read_text())
    rel = path.relative_to(ROOT)
    out = []

    def line(pos: int) -> int:
        return text.count("\n", 0, pos) + 1

    for m in KEY.finditer(text):
        out.append(f"{rel}:{line(m.start())} className key in a props type")
    for m in CAP_TAG.finditer(text):
        if path in NATIVE_TAG and m[1] == "Tag":
            continue
        if tag_attrs_with_classname(text, m.end()):
            out.append(f"{rel}:{line(m.start())} className= on component <{m[1]}>")
    for m in DESTRUCTURED.finditer(text):
        out.append(f"{rel}:{line(m.start())} className destructured in a component's params")
    for m in LOOK_LITERAL.finditer(text):
        out.append(f"{rel}:{line(m.start())} look given a literal; call a recipe from <Component>.looks.ts")
    return out


bad = []
for f in sorted((ROOT / "src").rglob("*.tsx")):
    if f.name not in SKIP:
        bad += findings(f)

if bad:
    print("\n".join(bad))
    print(
        f"R-no-component-classname: {len(bad)} finding(s); put the look on a wrapper element "
        "or give `look` a recipe call"
    )
    sys.exit(1)
print("Components take no className")

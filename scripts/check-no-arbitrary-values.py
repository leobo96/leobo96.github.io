#!/usr/bin/env python3
"""R-no-arbitrary-values: markup uses theme tokens or named utilities.

Fails on any Tailwind arbitrary value or variant (`text-[13px]`, `[grid-area:x]`,
`[&>span]:underline`, `max-w-[34em]`, `bg-black/[0.04]`) inside a string or
template literal in src/**/*.ts(x). Add a token to `@theme static` in
src/styles/site.css (or the shared design-system theme) or a named `@utility` in src/styles/site.css
instead. Array syntax, generics and selectors such as `meta[name="x"]` sit
outside class strings or are not preceded by `-`, `:`, `/` or a space, so they pass.

  python3 scripts/check-no-arbitrary-values.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = {"routeTree.gen.ts"}
LITERAL = re.compile(r'"([^"\n]*)"|`([^`]*)`')
INTERPOLATION = re.compile(r"\$\{[^{}]*\}")
# A bracket that opens a class part: at the start of a token, after a variant
# colon, after a utility dash, or as an opacity modifier.
ARBITRARY = re.compile(r"(?:^|[:\-/!])\[[^\]\s]+\]")


def findings(path: Path) -> list[str]:
    text = path.read_text()
    out = []
    for m in LITERAL.finditer(text):
        body = INTERPOLATION.sub(" ", m[1] if m[1] is not None else m[2])
        for token in body.split():
            if ARBITRARY.search(token):
                line = text.count("\n", 0, m.start()) + 1
                out.append(f"{path.relative_to(ROOT)}:{line} {token}")
    return out


bad = []
for f in sorted((ROOT / "src").rglob("*.ts*")):
    if f.name not in SKIP:
        bad += findings(f)

if bad:
    print("\n".join(bad))
    print(f"R-no-arbitrary-values: {len(bad)} arbitrary value(s); use a theme token or a named @utility")
    sys.exit(1)
print("No arbitrary values in class strings")

#!/usr/bin/env python3
"""R-layout-look-split and R-text-via-typography.

`className` lives only on native HTML elements, and one class string never mixes layout
and look. A unit is what one element ends up with:

  - a `className=` value in a .tsx file (its literals, the module constants it names, the
    `tv()` recipe or recipe slot it calls),
  - a module constant `const NAME = "..."` written in capitals,
  - one `tv({...})` recipe, or one slot of it, with all its variants.

Classes are told apart by what they declare:

  Layout: display, flex/grid, gap, padding, margin, width/height and min/max sizes, aspect
          ratio, object fit, position and inset, z-index (it rides with the position),
          scroll-margin, columns, areas, placement, alignment, the mark size utilities,
          and their responsive variants.
  Look:   colour, border, background, shadow, radius, opacity, transition, filter,
          hover/focus/dark states, animation, `before:`/`after:` styling, outline, cursor,
          and the scroll container's own behaviour (overflow, overscroll, scroll-padding,
          scrollbar), which sits on the element that scrolls.
  Text:   size, font, leading, tracking, case, italic, decoration, text colour, alignment,
          wrapping, and the colour transition of a link (`transition-link`): only in the Typography roles.
  Neutral: markers (`group`, `group/*`, `peer`, hook classes such as `entry`) and the
          `duration-*`/`ease-*` that qualify a transition declare nothing.

Fails when
  1. a unit holds layout and look classes,
  2. a text class appears outside src/components/Typography.tsx,
  3. a Typography role holds a layout or look class.

A unit preceded by `layout-look-exception: <name>` (a comment before the element, the
constant or the literal) is skipped when <name> is listed in DESIGN.md under
R-layout-look-split.

  python3 scripts/check-layout-look-split.py
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TYPOGRAPHY = ROOT / "src" / "modules" / "_shared" / "ui" / "typography" / "Typography.tsx"
DESIGN = ROOT / "DESIGN.md"

LITERAL = re.compile(r'"([^"\n]*)"|`([^`]*)`')
INTERPOLATION = re.compile(r"\$\{[^{}]*\}")
CLASSISH = re.compile(r"^[!a-zA-Z0-9:/\-_.*&()@\[\]]+!?$")
CLASSNAME_ATTR = re.compile(r"className=(?:\{|\"|`)")
CONST_UNIT = re.compile(r"^const\s+([A-Z][A-Z0-9_]*)\s*(?::[^=]+)?=\s*", re.M)
TV_CONST = re.compile(r"\bconst\s+(\w+)\s*=\s*tv\(")
EXCEPTION = re.compile(r"layout-look-exception:\s*([a-z0-9-]+)")
IDENT = re.compile(r"\b[A-Z][A-Z0-9_]{2,}\b")

LAYOUT = re.compile(
    r"^(?:"
    r"block|inline|inline-block|inline-flex|inline-grid|flex|grid|hidden|contents|flow-root|table"
    r"|flex-[a-z0-9]+|grid-(?:cols|rows|flow)-.+|(?:auto-cols|auto-rows)-.+"
    r"|(?:col|row)(?:-span|-start|-end)?-.+|areas?-.+"
    r"|(?:gap|gap-x|gap-y|space-x|space-y)-.+"
    r"|(?:p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me)-.+"
    r"|scroll-m[trblxyse]?-.+"
    r"|(?:w|h|size|min-w|min-h|max-w|max-h)-.+|aspect-.+|object-.+"
    r"|static|relative|absolute|fixed|sticky"
    r"|(?:inset|inset-x|inset-y|top|right|bottom|left|start|end)-.+|z-.+"
    r"|order-.+|(?:self|justify|justify-items|justify-self|items|place-content|place-items|place-self)-.+"
    r"|content-(?:start|center|end|between|around|evenly|stretch|baseline|normal)"
    r"|shrink(?:-.+)?|grow(?:-.+)?|basis-.+"
    r"|mark-size|mark-glyph|mark-scale-compact"
    r")$"
)
TEXT = re.compile(
    r"^(?:"
    r"text-.+|font-.+|leading-.+|tracking-.+"
    r"|uppercase|lowercase|capitalize|italic|not-italic"
    r"|underline|no-underline|decoration-.+|underline-thickness-.+|underline-offset-.+"
    r"|whitespace-.+|align-(?:icon|knob)"
    r"|transition-link"
    r")$"
)
NEUTRAL = re.compile(
    r"^(?:group|group/.+|peer|peer/.+|entry|stack-item|book-row|stack-inventory"
    r"|entry-figure-link|section-heading|reveal|revealed|cookie-bar|duration-.+|ease-.+)$"
)
PSEUDO = {"before", "after"}


def kind(token: str) -> str:
    """layout, text, neutral or look: the class without variants, important marker or sign."""
    *variants, last = token.split(":")
    name = last.strip("!").lstrip("-")
    if PSEUDO & {v.split("/")[0] for v in variants}:
        return "look"
    if NEUTRAL.match(name):
        return "neutral"
    if LAYOUT.match(name):
        return "layout"
    if TEXT.match(name):
        return "text"
    return "look"


def balanced_end(text: str, start: int, open_ch: str, close_ch: str) -> int:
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


def blank_comments(text: str) -> str:
    return re.sub(r"/\*.*?\*/|(?<![:\"'`\w])//[^\n]*", lambda m: re.sub(r"[^\n]", " ", m[0]), text, flags=re.S)


def literals(text: str, lo: int, hi: int):
    """(tokens, pos) of each class-like literal in text[lo:hi], object keys excluded."""
    for m in LITERAL.finditer(text, lo, hi):
        raw = m[1] if m[1] is not None else m[2]
        tokens = INTERPOLATION.sub(" ", raw).split()
        if not tokens or not all(CLASSISH.match(t) for t in tokens):
            continue
        if text[m.end() : m.end() + 12].lstrip().startswith(":"):
            continue
        yield tokens, m.start()


def design_exceptions() -> set[str]:
    text = DESIGN.read_text() if DESIGN.exists() else ""
    section = text.split("R-layout-look-split", 1)[-1][:8000]
    return set(re.findall(r"`([a-z0-9]+(?:-[a-z0-9]+)*)`\s*:", section))


class Module:
    """One .tsx/.ts file: its constants, its tv() recipes and their slots."""

    def __init__(self, path: Path):
        self.path = path
        self.raw = path.read_text()
        self.text = re.sub(
            r"\btypeRole\([^()]*(?:\([^()]*\)[^()]*)*\)",
            lambda m: re.sub(r"[^\n]", " ", m[0]),
            blank_comments(self.raw),
        )
        self.consts: dict[str, tuple[int, int]] = {}
        for m in CONST_UNIT.finditer(self.text):
            end = self.text.find(";\n", m.end())
            self.consts[m[1]] = (m.end(), len(self.text) if end < 0 else end)
        self.tvs: dict[str, tuple[int, int]] = {}
        for m in TV_CONST.finditer(self.text):
            self.tvs[m[1]] = (m.end() - 1, balanced_end(self.text, m.end() - 1, "(", ")"))
        self.bound: dict[str, tuple[str, str | None]] = {}
        for m in re.finditer(r"const\s+(\w+)\s*=\s*(\w+)\(", self.text):
            if m[2] in self.tvs:
                self.bound[m[1]] = (m[2], None)
        for m in re.finditer(r"const\s*\{([^}]*)\}\s*=\s*(\w+)\(", self.text):
            if m[2] in self.tvs:
                for name in re.findall(r"\w+", m[1]):
                    self.bound[name] = (m[2], name)
        self._memo: dict[str, list[str]] = {}

    def slot_tokens(self, recipe: str, slot: str | None) -> list[str]:
        lo, hi = self.tvs[recipe]
        out = []
        if slot is None:
            for toks, _ in literals(self.text, lo, hi):
                out += toks
        else:
            for m in re.finditer(r"\b%s\s*:\s*(\"[^\"\n]*\"|`[^`]*`)" % re.escape(slot), self.text[lo:hi]):
                out += INTERPOLATION.sub(" ", m[1][1:-1]).split()
        return out

    def const_tokens(self, name: str) -> list[str]:
        if name in self._memo:
            return self._memo[name]
        self._memo[name] = []
        lo, hi = self.consts[name]
        toks = [t for ts, _ in literals(self.text, lo, hi) for t in ts]
        toks += self.refs(lo, hi)
        self._memo[name] = toks
        return toks

    def refs(self, lo: int, hi: int) -> list[str]:
        """Tokens of the module constants and recipes named inside text[lo:hi]."""
        out = []
        span = self.text[lo:hi]
        for name in set(IDENT.findall(span)):
            if name in self.consts:
                out += self.const_tokens(name)
        for m in re.finditer(r"\b(\w+)(?:\.(\w+))?\(", span):
            head, slot = m[1], m[2]
            if head in self.tvs and slot is None:
                out += self.slot_tokens(head, None)
            elif head in self.bound:
                recipe, bslot = self.bound[head]
                out += self.slot_tokens(recipe, slot or bslot) if (slot or bslot) else self.slot_tokens(recipe, None)
        return out

    def exception_before(self, span: tuple[int, int], allowed: set[str], rel, line: int, out: list[str]) -> bool:
        window = self.raw[max(0, span[0] - 220) : span[1]]
        found = EXCEPTION.findall(window)
        if not found:
            return False
        if found[-1] not in allowed:
            out.append(f"{rel}:{line} exception `{found[-1]}` is not listed in DESIGN.md R-layout-look-split")
        return True

    def units(self):
        """(kind of unit, line, tokens, position for the exception comment)."""
        t = self.text
        line = lambda p: t.count("\n", 0, p) + 1
        for name, (lo, hi) in self.consts.items():
            toks = self.const_tokens(name)
            if toks:
                yield line(lo), toks, (t.rfind("const", 0, lo), lo)
        for m in CLASSNAME_ATTR.finditer(t):
            s = m.end() - 1
            e = t.find(t[s], s + 1) + 1 if t[s] in "\"`" else balanced_end(t, s, "{", "}")
            toks = [x for ts, _ in literals(t, s, e) for x in ts] + self.refs(s, e)
            if toks:
                yield line(s), toks, (t.rfind("<", 0, s), s)
        for name, (lo, hi) in self.tvs.items():
            slots = re.findall(r"\b(\w+)\s*:\s*(?:\"|`)", t[lo:hi])
            slotted = re.search(r"\bslots\s*:\s*\{", t[lo:hi])
            if slotted:
                s0 = lo + slotted.end() - 1
                body = t[s0 : balanced_end(t, s0, "{", "}")]
                names = [k for k in re.findall(r"\b(\w+)\s*:", body)]
                for slot in dict.fromkeys(names):
                    toks = self.slot_tokens(name, slot)
                    if toks:
                        yield line(lo), toks, (t.rfind("const", 0, lo), lo)
            else:
                toks = self.slot_tokens(name, None)
                if toks:
                    yield line(lo), toks, (t.rfind("const", 0, lo), lo)


def findings(path: Path, allowed: set[str]) -> list[str]:
    mod = Module(path)
    rel = path.relative_to(ROOT)
    out = []
    if path == TYPOGRAPHY:
        lo, hi = mod.tvs["typography"]
        for toks, pos in literals(mod.text, lo, hi):
            for tok in toks:
                if kind(tok) in ("layout", "look"):
                    out.append(f"{rel}:{mod.text.count(chr(10), 0, pos) + 1} {kind(tok)} class in a Typography role: {tok}")
        return out
    seen = set()
    for line, toks, pos in mod.units():
        key = (line, tuple(toks))
        if key in seen:
            continue
        seen.add(key)
        if mod.exception_before(pos, allowed, rel, line, out):
            continue
        kinds = {kind(x) for x in toks}
        if "layout" in kinds and "look" in kinds:
            out.append(f"{rel}:{line} layout and look in one class string: {' '.join(toks)[:90]}")
        for x in toks:
            if kind(x) == "text":
                out.append(f"{rel}:{line} text class outside Typography: {x}")
    return out


allowed = design_exceptions()
bad = []
for f in sorted((ROOT / "src").rglob("*.ts*")):
    if f.name != "routeTree.gen.ts":
        bad += findings(f, allowed)
bad = list(dict.fromkeys(bad))

if bad:
    print("\n".join(bad))
    mixed = sum("one class string" in b for b in bad)
    print(
        f"R-layout-look-split / R-text-via-typography: {mixed} mixed class string(s), "
        f"{len(bad) - mixed} other finding(s)"
    )
    sys.exit(1)
print("Layout and look are split; text goes through Typography")

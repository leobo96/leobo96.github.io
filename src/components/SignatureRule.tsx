import { tv, type VariantProps } from "tailwind-variants/lite";

/* The outer span is the 28x3 box (a grid, so the drawn rule fills it); the inner
   span is the magenta rule. `intro` is the rule drawn in the hero's entrance, a
   beat after the mark. */
const rule = tv({
  slots: {
    box: "grid h-size-3 w-size-28 flex-none",
    line: "origin-left animate-rule-draw rounded-2 bg-vivid-once motion-reduce:animate-none print:animate-none",
  },
  variants: {
    intro: { true: { line: "animation-delay-step-1" } },
  },
});

/** The magenta rule under the LB mark. It draws in once; the caller places it. */
export function SignatureRule(props: VariantProps<typeof rule>) {
  const { box, line } = rule(props);
  return (
    <span
      className={box()}
      data-draw={props.intro ? "" : undefined}
      aria-hidden="true"
    >
      <span className={line()} />
    </span>
  );
}

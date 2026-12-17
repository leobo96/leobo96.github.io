import { useEffect, useState } from "react";
import { cx, tv, type VariantProps } from "tailwind-variants/lite";
import { Typography, typeRole } from "./Typography";

/* `place` is where the clock sits: the rail (a block that stacks label over time in
   the collapsed strip) or the footer colophon (gone once the rail is back). */
const milanTime = tv({
  variants: {
    place: {
      rail: "block rail-collapsed:flex rail-collapsed:flex-col rail-collapsed:items-start",
      footer: "rail:hidden",
    },
  },
});

/**
 * Live Europe/Rome clock (rail foot, and footer colophon in the top-bar layout,
 * above 1024px). Server-rendered
 * and no-JS fallback is a quiet placeholder; the clock starts only
 * after hydration, so there is no mismatch and no stale time is
 * ever presented as live. The caller wraps it for its spacing.
 */
export function MilanTime({ place }: Required<VariantProps<typeof milanTime>>) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Europe/Rome",
      }).format(new Date());
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={cx(
        milanTime({ place }),
        typeRole(place === "rail" ? "clockRail" : "clockFooter"),
      )}
      aria-label={time ? `Milan, ${time}` : undefined}
    >
      <Typography preset="clockLabel" as="span">
        Milan{" "}
      </Typography>
      <Typography preset="clockTime" as="span">
        {time ?? "--:--"}
      </Typography>
    </span>
  );
}

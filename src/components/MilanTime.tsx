import { useEffect, useState } from "react";

import type { LayoutProps } from "./layout/index";
import type { LookProp } from "./looks";
import { Typography } from "./Typography";

/**
 * The one live datum in the marginalia (Leonardo, 12 Dec 2026): the
 * current time in Milan, mono, one per screen: rail on desktop,
 * footer only where the rail is absent (CSS hides the footer copy
 * above 1024px). Server-rendered
 * and no-JS fallback is a quiet placeholder; the clock starts only
 * after hydration, so there is no mismatch and no stale time is
 * ever presented as live.
 */
export function MilanTime({
  preset,
  look,
  ...layout
}: LayoutProps & { preset: "clockRail" | "clockFooter"; look?: LookProp }) {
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
    <Typography
      as="span"
      preset={preset}
      look={look}
      aria-label={time ? `Milan, ${time}` : undefined}
      {...layout}
    >
      <Typography preset="clockLabel" as="span">
        Milan{" "}
      </Typography>
      <Typography preset="clockTime" as="span">
        {time ?? "--:--"}
      </Typography>
    </Typography>
  );
}

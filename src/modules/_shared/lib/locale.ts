import { useRouterState } from "@tanstack/react-router";

/** One prerendered page per language: the address is the choice. */
export type Locale = "en" | "it";

export const LOCALE_PATHS: Record<Locale, string> = { en: "/", it: "/it" };

export function useLocale(): Locale {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return pathname === "/it" || pathname.startsWith("/it/") ? "it" : "en";
}

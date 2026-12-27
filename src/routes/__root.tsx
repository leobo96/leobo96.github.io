import type { ReactNode } from "react";
import { createRootRoute } from "@tanstack/react-router";

import appCss from "#/app/styles/tokens.css?url";
import { getRouter } from "#/router";
import { SiteLayout, useScrollSpy } from "@leobo96/design-system";
import { HeadContent, Scripts } from "@tanstack/react-router";
import { THEME_BOOT_SCRIPT } from "#/modules/_shared/ui/layout/theme";
import { UmamiScript } from "#/modules/_shared/lib/tracking";
import { useCookieConsent } from "#/modules/_shared/lib/cookie-consent";
import { CookieBanner } from "#/modules/_shared/ui/layout/CookieBanner";
import { useContent } from "#/modules/_shared/ui/layout/useContent";
import { profileLinks } from "#/modules/_shared/ui/layout/profile-links";
import { LOCALE_PATHS, useLocale } from "#/modules/_shared/lib/locale";
import { useTheme } from "#/modules/_shared/ui/layout/theme";

/**
 * Site shell: the TanStack Start shell component. It owns all site-specific
 * data (content, language, theme, scroll-spy) and injects it into the abstract
 * design-system `SiteLayout` via props. No layout logic or site content is
 * imported by the design system.
 */
function SiteShell({ children }: { children: ReactNode }): ReactNode {
  const locale = useLocale();
  const { consent } = useCookieConsent();
  const { nav, shell, signature, colophon } = useContent();
  const { theme, toggleTheme } = useTheme();
  const { activeId, handleNavigate } = useScrollSpy(nav);
  // The other language opens on the section being read.
  const at = activeId && activeId !== "home" ? `#${activeId}` : "";

  return (
    <SiteLayout
      headExtra={
        <>
          {consent === true && <UmamiScript />}
          <HeadContent />
        </>
      }
      bodyScripts={<Scripts />}
      themeScript={THEME_BOOT_SCRIPT}
      lang={locale}
      labels={shell.labels}
      railLabels={shell.railLabels}
      language={{
        label: shell.language,
        current: locale,
        options: [
          { code: "en", label: "English", href: `${LOCALE_PATHS.en}${at}` },
          { code: "it", label: "Italiano", href: `${LOCALE_PATHS.it}${at}` },
        ],
      }}
      navItems={nav}
      aboutLinks={profileLinks}
      signature={signature}
      footerColophon={colophon}
      theme={theme}
      toggleTheme={toggleTheme}
      activeId={activeId}
      handleNavigate={handleNavigate}
    >
      <CookieBanner />
      {children}
    </SiteLayout>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://leobo96-github-io.vercel.app/og.png",
      },
      { property: "og:image:width", content: "1200" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://leobo96-github-io.vercel.app/og.png",
      },
    ],
    links: [
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: SiteShell,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}

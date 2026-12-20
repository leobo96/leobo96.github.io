import type { ReactNode } from "react";
import { createRootRoute } from "@tanstack/react-router";

import appCss from "#/app/styles/tokens.css?url";
import { getRouter } from "#/router";
import { SiteLayout, useScrollSpy } from "@leobo96/design-system";
import { HeadContent, Scripts } from "@tanstack/react-router"
import { THEME_BOOT_SCRIPT } from "#/modules/_shared/ui/layout/theme"
import { UmamiScript } from "#/modules/_shared/lib/tracking"
import { useCookieConsent } from "#/modules/_shared/lib/cookie-consent"
import { CookieBanner } from "#/modules/_shared/ui/layout/CookieBanner"
import { useContent } from "#/modules/_shared/ui/layout/useContent"
import { useTheme } from "#/modules/_shared/ui/layout/theme";
import { useRail } from "#/modules/_shared/ui/layout/useRail";

/**
 * Site shell: the TanStack Start shell component. It owns all site-specific
 * data (content, theme, rail, scroll-spy) and injects it into the abstract
 * design-system `SiteLayout` via props. No layout logic or site content is
 * imported by the design system.
 */
function SiteShell({ children }: { children: ReactNode }): ReactNode {
  const { consent } = useCookieConsent()
  const { NAV_ITEMS, ABOUT, SIGNATURE, FOOTER } = useContent();
  const { theme, toggleTheme } = useTheme();
  const { railExpanded, toggleRail } = useRail();
  const { activeId, handleNavigate } = useScrollSpy(NAV_ITEMS);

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
      navItems={NAV_ITEMS}
      aboutLinks={ABOUT.links}
      signature={SIGNATURE}
      footerColophon={FOOTER.colophon}
      theme={theme}
      toggleTheme={toggleTheme}
      railExpanded={railExpanded}
      toggleRail={toggleRail}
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
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        name: "title",
        content:
          "Leonardo Bonaventura — Product Engineer, AI-first · TypeScript, React, AWS",
      },
      {
        name: "description",
        content:
          "Leonardo Bonaventura — Product Engineer, AI-first · TypeScript, React, AWS. Product work in fintech at Plannix.",
      },
      {
        property: "og:title",
        content:
          "Leonardo Bonaventura — Product Engineer, AI-first · TypeScript, React, AWS",
      },
      {
        property: "og:description",
        content: "Product work in fintech at Plannix.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://leobo96.github.io/" },
      { property: "og:image", content: "https://leobo96.github.io/og.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "LB — notes, late. Leonardo Bonaventura — Product Engineer, AI-first · TypeScript, React, AWS. Product work in fintech at Plannix.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content:
          "Leonardo Bonaventura — Product Engineer, AI-first · TypeScript, React, AWS",
      },
      {
        name: "twitter:description",
        content: "Product work in fintech at Plannix.",
      },
      { name: "twitter:image", content: "https://leobo96.github.io/og.png" },
    ],
    links: [
      // Canonical (review91 V05): one URL for the one page, matching
      // og:url — fragments and query strings never fork the index.
      {
        rel: "canonical",
        href: "https://leobo96.github.io/",
      },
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
      // No font preloads: the WOFF2 fonts are inlined as base64 data URIs
      // into the CSS (build.assetsInlineLimit), so there are no font files
      // to preload — the deploy path only accepts UTF-8 text files.
    ],
  }),
  shellComponent: SiteShell,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}

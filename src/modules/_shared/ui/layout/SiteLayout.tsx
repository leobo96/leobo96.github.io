// Site layout: document shell for leobo96.github.io.
// Delegates <html><head><body> to Layout from the design system; the site
// supplies site-specific head (theme-color, theme boot script) and body
// scripts. Navigation (header/rail), Colophon (footer), skip link and the
// page grid live here — children render inside <main>.
import type { ReactNode } from "react";
import { cx } from "tailwind-variants/lite";
import { Layout } from "@leobo96/design-system";
import { HeadContent, Scripts } from "@tanstack/react-router";
import { Navigation } from "./Navigation";
import { Colophon } from "./Colophon";
import { useScrollSpy } from "./useScrollSpy";
import { THEME_BOOT_SCRIPT } from "./theme";
import { useContent } from "./useContent";
import { useTheme } from "./theme";
import { useRail } from "./useRail";
export type SiteLayoutProps = {
  children: ReactNode;
};

/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts. Navigation (header/rail), Colophon (footer), skip link
 * and the page grid live here — children render inside <main>.
 */
export function SiteLayout({ children }: SiteLayoutProps) {
  const { NAV_ITEMS, ABOUT, SIGNATURE } = useContent();
  const { theme, toggleTheme } = useTheme();
  const { railExpanded, toggleRail } = useRail();
  const { activeId, handleNavigate } = useScrollSpy();

  const PAGE_GRID =
    "mx-auto grid max-w-size-page-max grid-cols-page justify-center gap-page-gap px-28 max-rail:block max-rail:max-w-size-page-bar-max max-phone:max-w-size-page-phone-max max-phone:px-20 rail-compact:px-24 print:block";
  const PAGE_GRID_TRANSITION = "transition-grid-columns duration-rail ease-out";

  return (
    <Layout
      lang="en"
      headExtra={
        <>
          <meta name="color-scheme" content="light" />
          <meta name="theme-color" content="#EDE6DA" />
          {/* THEME_BOOT_SCRIPT is a build-time constant, never user input; it must run inline before first paint. */}
          {/* oxlint-disable-next-line react/no-danger */}
          <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
          <HeadContent />
        </>
      }
      bodyScripts={<Scripts />}
    >
      {/* layout-look-exception: skip-link */}
      <a
        className={cx(
          "absolute h-size-1 w-size-1 overflow-hidden clip-hidden print:hidden! focus:relative focus:mt-8 focus:ml-page-margin focus:flex focus:h-auto focus:min-h-size-44 focus:w-size-content-max focus:items-center focus:overflow-visible focus:rounded-none focus:border-0 focus:border-b focus:border-dotted focus:border-border-subtle focus:bg-surface-page focus:px-8 focus:outline-offset-focus focus:clip-none focus:max-rail:mx-auto focus:max-rail:w-size-content-inset focus:max-phone:w-size-content-inset-phone",
        )}
        href="#main"
      >
        Skip to main content
      </a>
      {/* layout-look-exception: page-grid-transition */}
      <div className={cx(PAGE_GRID, PAGE_GRID_TRANSITION)}>
        <Navigation
          activeId={activeId}
          topbar={false}
          theme={theme}
          railExpanded={railExpanded}
          onToggleTheme={toggleTheme}
          onToggleRail={toggleRail}
          onNavigate={handleNavigate}
          navItems={NAV_ITEMS}
          aboutLinks={ABOUT.links}
          signature={SIGNATURE}
        />
        <main
          id="main"
          tabIndex={-1}
          className="col-start-1 min-w-size-0 pb-16 max-rail:mx-auto max-rail:max-w-size-content-max"
        >
          {children}
        </main>
      </div>
      <Colophon />
    </Layout>
  );
}

// Site layout: document shell for leobo96.github.io.
// Delegates <html><head><body> to Layout from the design system; the site
// supplies site-specific head (theme-color, theme boot script) and body
// scripts. Children (page content) render directly in <body> — pages own
// their own reading-column grid and rail chrome.
import type { ReactNode } from "react";
import { Layout } from "@leobo96/design-system";
import { HeadContent, Scripts } from "@tanstack/react-router";

import { THEME_BOOT_SCRIPT } from "#/modules/_shared/lib/theme/theme";

export type SiteLayoutProps = {
  children: ReactNode;
};

/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts. Page content is the child.
 */
export function SiteLayout({ children }: SiteLayoutProps) {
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
      {children}
    </Layout>
  );
}

import { HeadContent, Scripts } from "@tanstack/react-router";

import { THEME_BOOT_SCRIPT } from "#/modules/_shared/lib/theme/theme";

/**
 * RootDocument — the document shell rendered by the root route's
 * `shellComponent`. It owns the <html> skeleton, theme boot script and
 * head/body wiring. No routing logic lives here; it is pure markup.
 */
export function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        {/* color-scheme is declared explicitly so the light base is never
            auto-inverted by force-dark; the boot script (below, first in
            head) updates it before first paint when a theme is stored. */}
        <meta name="color-scheme" content="light" />
        {/* theme-color sits before the boot script (not in HeadContent)
            so a stored dark theme recolours the browser chrome before
            first paint; the toggle keeps it in sync after that. */}
        <meta name="theme-color" content="#EDE6DA" />
        {/* THEME_BOOT_SCRIPT is a build-time constant, never user input; it must run inline before first paint. */}
        {/* oxlint-disable-next-line react/no-danger */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        {children}

        <Scripts />
      </body>
    </html>
  );
}

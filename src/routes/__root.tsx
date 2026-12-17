import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles/tokens.css?url";
import { THEME_BOOT_SCRIPT } from "../theme";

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
        title:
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
      {
        property: "og:image",
        content: "https://leobo96.github.io/og.png",
      },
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
      {
        name: "twitter:image",
        content: "https://leobo96.github.io/og.png",
      },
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
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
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

import { LOCALE_PATHS, type Locale } from "./locale";

const SITE = "https://leobo96-github-io.vercel.app";
const TITLE =
  "Leonardo Bonaventura — Product Engineer, AI-first · TypeScript, React, AWS";
const ABOUT_WORK: Record<Locale, string> = {
  en: "Product work in fintech at Plannix.",
  it: "Lavoro sul prodotto nel fintech, in Plannix.",
};

const OG_LOCALES: Record<Locale, string> = { en: "en_US", it: "it_IT" };

/** The head tags that differ between the two language pages. */
export function pageHead(locale: Locale) {
  const line = ABOUT_WORK[locale];
  const url = `${SITE}${LOCALE_PATHS[locale]}`;
  return {
    meta: [
      { title: TITLE },
      {
        name: "description",
        content: `Leonardo Bonaventura — Product Engineer, AI-first · TypeScript, React, AWS. ${line}`,
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: line },
      { property: "og:url", content: url },
      { property: "og:locale", content: OG_LOCALES[locale] },
      {
        property: "og:locale:alternate",
        content: OG_LOCALES[locale === "en" ? "it" : "en"],
      },
      {
        property: "og:image:alt",
        content: `LB — notes, late. ${TITLE}. ${line}`,
      },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: line },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "en", href: `${SITE}/` },
      { rel: "alternate", hrefLang: "it", href: `${SITE}/it` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}/` },
    ],
  };
}

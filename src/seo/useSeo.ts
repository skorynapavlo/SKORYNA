import { useEffect } from "react";
import seo from "./seo.json";

export type SeoLocale = "uk" | "en";

const fill = (s: string) => s.split("{{SITE}}").join(seo.siteUrl);

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setLink = (rel: string, href: string, hreflang?: string) => {
  const sel = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(sel);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

/** Keeps <html lang>, title, meta tags, hreflang and JSON-LD in sync with the active language. */
export const useSeo = (locale: SeoLocale) => {
  useEffect(() => {
    const l = seo.locales[locale];
    const url = seo.siteUrl + l.path;

    document.documentElement.lang = l.htmlLang;
    document.title = l.title;

    setMeta("name", "description", l.description);
    setLink("canonical", url);
    setLink("alternate", seo.siteUrl + seo.locales.uk.path, "uk");
    setLink("alternate", seo.siteUrl + seo.locales.en.path, "en");
    setLink("alternate", seo.siteUrl + "/", "x-default");

    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", seo.brand);
    setMeta("property", "og:title", l.title);
    setMeta("property", "og:description", l.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:locale", l.ogLocale);
    setMeta("property", "og:image", seo.siteUrl + "/og-image.png");
    setMeta("property", "og:image:width", "1200");
    setMeta("property", "og:image:height", "630");
    setMeta("property", "og:image:alt", l.ogAlt);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", l.title);
    setMeta("name", "twitter:description", l.description);
    setMeta("name", "twitter:image", seo.siteUrl + "/og-image.png");
    setMeta("name", "twitter:image:alt", l.ogAlt);

    let ld = document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = fill(JSON.stringify(seo.jsonLd[locale]));
  }, [locale]);
};

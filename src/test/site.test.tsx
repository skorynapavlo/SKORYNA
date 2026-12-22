import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import App from "@/App";
import { translations } from "@/i18n/translations";
import seo from "@/seo/seo.json";

const mount = (path: string) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

describe("SKORYNA site", () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
    document.head.innerHTML = "";
  });

  it.each([
    ["/uk", "uk"],
    ["/en", "en"],
  ] as const)("renders %s in its own language with correct head tags", (path, loc) => {
    mount(path);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(translations[loc].hero.title);
    expect(document.documentElement.lang).toBe(loc);
    expect(document.title).toBe(seo.locales[loc].title);
    const canonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute("href");
    expect(canonical).toBe(seo.siteUrl + seo.locales[loc].path);
    expect(document.head.querySelectorAll('link[rel="alternate"]').length).toBe(3);
    expect(document.body.textContent?.toLowerCase()).not.toContain("emigli");
    expect(document.body.innerHTML).toContain("info@skoryna.com");
  });

  it("redirects / to a language version", () => {
    localStorage.setItem("locale", "en");
    mount("/");
    expect(window.location.pathname).toBe("/en");
  });

  it("has matching structure in both languages", () => {
    const shape = (v: unknown): unknown =>
      Array.isArray(v) ? [v.length, ...v.map(shape)] : v && typeof v === "object"
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;
    expect(shape(translations.uk)).toEqual(shape(translations.en));
  });

  it("contains no EMIgli branding in translations or SEO data", () => {
    const all = JSON.stringify([translations, seo]).toLowerCase();
    expect(all).not.toContain("emigli");
    expect(all).not.toContain("еміглі");
  });
});

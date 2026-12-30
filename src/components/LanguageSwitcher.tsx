import { Link, useNavigate } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

const options = [
  { locale: "uk", label: "UA", name: "Українська" },
  { locale: "en", label: "EN", name: "English" },
] as const;

/** The section under the header and its offset, so the other language opens at the same place. */
const currentPlace = () => {
  const section = [...document.querySelectorAll<HTMLElement>("section[id]")]
    .reverse()
    .find((el) => el.getBoundingClientRect().top <= 80);
  return section
    ? { id: section.id, offset: section.getBoundingClientRect().top }
    : { id: null, offset: window.scrollY };
};

const LanguageSwitcher = () => {
  const { locale, t } = useI18n();
  const navigate = useNavigate();

  return (
    <nav aria-label={t.nav.language} className="flex items-center">
      {options.map((o) => (
        <Link
          key={o.locale}
          to={`/${o.locale}`}
          onClick={(e) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            if (o.locale !== locale) navigate(`/${o.locale}`, { state: { place: currentPlace() } });
          }}
          hrefLang={o.locale}
          lang={o.locale}
          title={o.name}
          aria-current={o.locale === locale ? "true" : undefined}
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium transition-colors",
            o.locale === locale
              ? "text-foreground underline decoration-accent decoration-2 underline-offset-[6px]"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {o.label}
        </Link>
      ))}
    </nav>
  );
};

export default LanguageSwitcher;

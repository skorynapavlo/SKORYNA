import { Link, useLocation } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

const options = [
  { locale: "uk", label: "UA", name: "Українська" },
  { locale: "en", label: "EN", name: "English" },
] as const;

const LanguageSwitcher = () => {
  const { locale, t } = useI18n();
  const { hash } = useLocation();

  return (
    <nav aria-label={t.nav.language} className="flex items-center">
      {options.map((o) => (
        <Link
          key={o.locale}
          to={{ pathname: `/${o.locale}`, hash }}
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

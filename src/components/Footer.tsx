import { useI18n } from "@/i18n/I18nProvider";
import { site } from "@/config/site";
import logo from "@/assets/skoryna-logo-white.png";

const Footer = () => {
  const { t } = useI18n();
  const links = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.expertise, href: "#expertise" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="bg-primary py-12 text-primary-foreground">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <img src={logo} alt="SKORYNA" width={1800} height={159} className="h-4 w-auto md:h-5" />
            <p className="mt-3 text-sm text-primary-foreground/70">{t.footer.tagline}</p>
            <a href={`mailto:${site.email}`} className="mt-2 flex min-h-11 w-fit items-center text-sm text-primary-foreground/70 underline underline-offset-4 hover:text-primary-foreground">
              {site.email}
            </a>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-primary-foreground/70">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center hover:text-primary-foreground">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-10 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} SKORYNA. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
};

export default Footer;

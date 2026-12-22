import siemensLogo from "@/assets/siemens-healthineers-logo.svg";
import geLogo from "@/assets/ge-healthcare-logo.svg";
import philipsLogo from "@/assets/philips-logo.svg";
import canonLogo from "@/assets/canon-wordmark.svg";
import fujifilmLogo from "@/assets/fujifilm-logo.svg";
import { useI18n } from "@/i18n/I18nProvider";

const logos = [
  { src: siemensLogo, alt: "Siemens Healthineers" },
  { src: geLogo, alt: "GE HealthCare" },
  { src: philipsLogo, alt: "Philips" },
  { src: canonLogo, alt: "Canon Medical Systems" },
  { src: fujifilmLogo, alt: "Fujifilm Healthcare" },
];

const ManufacturersTicker = () => {
  const { t } = useI18n();
  return (
    <div className="mb-14 border-y border-border py-6">
      <p className="mb-5 text-sm text-muted-foreground">{t.projects.tickerLabel}</p>
      <ul className="flex flex-wrap items-center gap-x-10 gap-y-5 md:gap-x-14">
        {logos.map((logo) => (
          <li key={logo.alt} className="flex h-8 items-center md:h-10">
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-full w-auto max-w-[120px] object-contain opacity-70 grayscale md:max-w-[150px]"
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManufacturersTicker;

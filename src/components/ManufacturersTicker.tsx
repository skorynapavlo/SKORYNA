import siemensLogo from "@/assets/siemens-healthineers-logo.svg";
import geLogo from "@/assets/ge-healthcare-logo.svg";
import philipsLogo from "@/assets/philips-logo.svg";
import canonLogo from "@/assets/canon-wordmark.svg";
import fujifilmLogo from "@/assets/fujifilm-logo.svg";

const logos = [
  { src: siemensLogo, alt: "Siemens Healthineers" },
  { src: geLogo, alt: "GE HealthCare" },
  { src: philipsLogo, alt: "Philips" },
  { src: canonLogo, alt: "Canon Medical Systems" },
  { src: fujifilmLogo, alt: "Fujifilm Healthcare" },
];

// Each half holds the set twice, so it is always wider than the container and leaves no gap.
const half = [...logos, ...logos];

const ManufacturersTicker = () => (
  <div className="mb-14 overflow-hidden border-y border-border py-6">
    <div className="marquee flex w-max">
      {[...half, ...half].map((logo, i) => (
        <div
          key={i}
          aria-hidden={i >= logos.length}
          className={`flex h-10 shrink-0 items-center px-8 md:h-12 md:px-12 ${i >= logos.length ? "marquee-copy" : ""}`}
        >
          <img
            src={logo.src}
            alt={i < logos.length ? logo.alt : ""}
            className="h-full w-auto max-w-[120px] object-contain md:max-w-[160px]"
            loading="eager"
            decoding="sync"
          />
        </div>
      ))}
    </div>
  </div>
);

export default ManufacturersTicker;

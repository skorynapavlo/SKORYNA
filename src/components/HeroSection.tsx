import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";
import logo from "@/assets/skoryna-logo.png";

// Signal strength before and after the shield. Drawn in SVG user units.
const W = 1200;
const H = 120;
const MID = H / 2;
const PERIOD = 64;
const BAR_X = 700;
const BAR_W = 10;

const sine = (from: number, to: number, amp: number) => {
  let d = "";
  for (let x = from; x <= to; x += 4) {
    const y = MID + amp * Math.sin((x / PERIOD) * 2 * Math.PI);
    d += `${x === from ? "M" : "L"}${x} ${y.toFixed(2)} `;
  }
  return d;
};

const AttenuationWave = ({ label, alt }: { label: string; alt: string }) => (
  <figure className="relative mt-8 md:mt-10">
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={alt}
      className="block h-20 w-full md:h-28"
    >
      <defs>
        <clipPath id="clip-before">
          <rect x="0" y="0" width={BAR_X - BAR_W / 2} height={H} />
        </clipPath>
        <clipPath id="clip-after">
          <rect x={BAR_X + BAR_W / 2} y="0" width={W - BAR_X} height={H} />
        </clipPath>
      </defs>

      <g clipPath="url(#clip-before)">
        <g className="wave-travel">
          <path
            d={sine(-PERIOD, BAR_X + PERIOD, 30)}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </g>
      <g clipPath="url(#clip-after)">
        <g className="wave-travel">
          <path
            d={sine(BAR_X - PERIOD, W + PERIOD, 2.5)}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeOpacity="0.55"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </g>
      <rect x={BAR_X - BAR_W / 2} y="4" width={BAR_W} height={H - 8} fill="hsl(var(--accent))" />
    </svg>
    <figcaption
      className="absolute top-full mt-2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-accent md:text-sm"
      style={{ left: `${(BAR_X / W) * 100}%` }}
    >
      {label}
    </figcaption>
  </figure>
);

const HeroSection = () => {
  const { t } = useI18n();

  return (
    <section className="bg-background pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="container">
        <img
          src={logo}
          alt="SKORYNA"
          width={1800}
          height={159}
          className="block h-auto w-full"
        />

        <AttenuationWave label={t.hero.waveLabel} alt={t.hero.waveAlt} />

        <div className="mt-16 grid gap-8 md:mt-20 md:grid-cols-12 md:gap-8">
          <h1 className="font-display text-2xl font-medium leading-snug md:col-span-7 md:text-[2rem] md:leading-snug">
            {t.hero.title}
          </h1>
          <div className="md:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">{t.hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <a href="#projects">
                  {t.hero.viewProjects} <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">{t.hero.discuss}</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

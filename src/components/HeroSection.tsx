import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";
import heroPhoto from "@/assets/hero-rf-cage.webp";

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
    <section className="bg-background pb-16 pt-24 md:pb-20 md:pt-28">
      <div className="container">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="min-w-0 md:col-span-6">
            <h1 className="font-display text-[1.75rem] font-medium leading-tight tracking-[-0.02em] lg:text-[2.5rem]">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">{t.hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
          <div className="min-w-0 md:col-span-6">
            <img
              src={heroPhoto}
              alt={t.projects.items.cages.title}
              width={1600}
              height={1664}
              className="aspect-[4/3] w-full rounded-md object-cover md:aspect-square"
            />
          </div>
        </div>
        <div className="pb-6">
          <AttenuationWave label={t.hero.waveLabel} alt={t.hero.waveAlt} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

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
  <figure className="relative">
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={alt}
      className="block h-14 w-full md:h-[clamp(3.5rem,11svh,7rem)] [@media(max-height:600px)]:h-10"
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
            stroke="hsl(var(--primary-foreground))"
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
            stroke="hsl(var(--primary-foreground))"
            strokeOpacity="0.55"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </g>
      <rect x={BAR_X - BAR_W / 2} y="4" width={BAR_W} height={H - 8} fill="hsl(var(--signal))" />
    </svg>
    <figcaption
      className="absolute top-full mt-2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-signal md:text-sm"
      style={{ left: `${(BAR_X / W) * 100}%` }}
    >
      {label}
    </figcaption>
  </figure>
);

const HeroSection = () => {
  const { t } = useI18n();

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-primary pt-16 text-primary-foreground">
      <img
        src={heroPhoto}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_49%] opacity-80"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary via-primary/60 to-primary/25 md:bg-gradient-to-r md:from-primary md:via-primary/65 md:to-transparent" />

      <div className="container flex flex-1 flex-col justify-center py-6 [@media(max-height:600px)]:py-3">
        <h1 className="md:whitespace-pre-line max-w-3xl font-display text-[1.75rem] font-medium leading-tight tracking-[-0.02em] md:text-[clamp(1.9rem,5.5svh,3rem)] [@media(max-height:600px)]:text-[1.5rem]">
          {t.hero.title}
        </h1>
        <p className="md:whitespace-pre-line mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/85 md:text-lg [@media(max-height:600px)]:hidden">{t.hero.lead}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap [@media(max-height:600px)]:mt-4 [@media(max-height:600px)]:gap-2">
          <Button size="lg" variant="secondary" asChild>
            <a href="#contact">
              {t.hero.discuss} <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-primary-foreground/50 bg-transparent hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
            <a href="#projects">{t.hero.viewProjects}</a>
          </Button>
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium text-primary-foreground/85 [@media(max-height:600px)]:hidden">
          {t.hero.stats.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>

      <div className="container pb-12 [@media(max-height:600px)]:pb-8">
        <AttenuationWave label={t.hero.waveLabel} alt={t.hero.waveAlt} />
      </div>
    </section>
  );
};

export default HeroSection;

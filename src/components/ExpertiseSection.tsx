import SectionLayout from "@/components/SectionLayout";
import { useI18n } from "@/i18n/I18nProvider";

const ExpertiseSection = () => {
  const { t } = useI18n();
  const e = t.expertise;

  return (
    <SectionLayout id="expertise" title={e.title} dark>
      <p className="mb-3 font-display text-xl font-medium md:text-2xl">{e.headline}</p>
      <p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{e.lead}</p>

      <dl className="mt-10 border-b border-primary-foreground/15">
        {e.specs.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-1 border-t border-primary-foreground/15 py-4 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <dt className="text-primary-foreground/70">{s.label}</dt>
            <dd className="font-display text-3xl font-medium tabular-nums text-signal md:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-14 font-display text-lg font-medium">{e.stepsTitle}</h3>
      <ol className="mt-6 border-b border-primary-foreground/15">
        {e.steps.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[2rem_1fr] gap-x-4 border-t border-primary-foreground/15 py-5">
            <span className="font-display text-lg font-medium text-signal">{i + 1}</span>
            <div>
              <p className="font-medium">{s.title}</p>
              <p className="mt-1 text-primary-foreground/70">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </SectionLayout>
  );
};

export default ExpertiseSection;

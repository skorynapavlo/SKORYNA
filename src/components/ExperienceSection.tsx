import SectionLayout from "@/components/SectionLayout";
import { useI18n } from "@/i18n/I18nProvider";

const ExperienceSection = () => {
  const { t } = useI18n();
  return (
    <SectionLayout id="experience" title={t.experience.title} className="bg-muted">
      <div className="border-b border-border">
        {t.experience.rows.map((r) => (
          <div key={r.period} className="grid gap-1 border-t border-border py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <p className="text-sm font-semibold tabular-nums text-accent sm:pt-1">{r.period}</p>
            <div>
              <p className="text-lg font-medium">{r.role}</p>
              <p className="mt-1 whitespace-pre-line text-muted-foreground">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
};

export default ExperienceSection;

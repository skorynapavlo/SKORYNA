import SectionLayout from "@/components/SectionLayout";
import { useI18n } from "@/i18n/I18nProvider";

const AboutSection = () => {
  const { t } = useI18n();
  return (
    <SectionLayout id="about" title={t.about.title} className="border-t border-border">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
        <p>{t.about.p1}</p>
        <p className="text-muted-foreground">{t.about.p2}</p>
      </div>
    </SectionLayout>
  );
};

export default AboutSection;

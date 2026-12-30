import { useState } from "react";
import { Send, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useI18n } from "@/i18n/I18nProvider";
import { site } from "@/config/site";

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`;

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

const ContactSection = () => {
  const { toast } = useToast();
  const { t, locale } = useI18n();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set("_subject", `New SKORYNA website inquiry (${locale.toUpperCase()})`);
    formData.set("_captcha", "true");
    formData.set("_template", "table");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const result = await response.json().catch(() => null);
      // The service can answer with HTTP 200 and still report a failure in the body.
      if (!response.ok || String(result?.success) === "false") throw new Error("Form submission failed");

      (window as GtagWindow).gtag?.("event", "generate_lead");
      toast({ title: t.contact.toastTitle, description: t.contact.toastDescription });
      form.reset();
    } catch {
      toast({
        title: t.contact.errorTitle,
        description: t.contact.errorDescription,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-background py-20 md:py-28">
      <div className="container grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="min-w-0 md:col-span-4">
          <h2 className="font-display text-2xl font-medium leading-tight md:text-xl lg:text-3xl">{t.contact.title}</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{t.contact.description}</p>
          <a
            href={`mailto:${site.email}`}
            onClick={() => (window as GtagWindow).gtag?.("event", "email_click")}
            className="mt-8 inline-flex min-h-11 items-center gap-3 font-medium text-foreground underline decoration-accent decoration-2 underline-offset-4"
          >
            <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
            {site.email}
          </a>
          {site.socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-md border border-border bg-card p-6 min-w-0 md:col-span-8 md:p-8"
        >
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">{t.contact.nameLabel}</label>
              <Input id="contact-name" name="name" maxLength={100} autoComplete="name" placeholder={t.contact.namePlaceholder} required />
            </div>
            <div>
              <label htmlFor="contact-company" className="mb-1.5 block text-sm font-medium">{t.contact.companyLabel}</label>
              <Input id="contact-company" name="company" maxLength={150} autoComplete="organization" placeholder={t.contact.companyPlaceholder} />
            </div>
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">{t.contact.emailLabel}</label>
            <Input id="contact-email" name="email" maxLength={254} type="email" autoComplete="email" placeholder={t.contact.emailPlaceholder} required />
          </div>
          <div>
            <label htmlFor="contact-details" className="mb-1.5 block text-sm font-medium">{t.contact.detailsLabel}</label>
            <Textarea id="contact-details" name="message" maxLength={4000} placeholder={t.contact.detailsPlaceholder} rows={5} required />
          </div>
          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={loading}>
            {loading ? t.contact.sending : (<>{t.contact.send} <Send className="ml-2 h-4 w-4" /></>)}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;

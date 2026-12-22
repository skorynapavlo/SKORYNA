import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import ManufacturersTicker from "@/components/ManufacturersTicker";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import cage1 from "@/assets/cage-t.jpg";
import cage2 from "@/assets/cage-a.jpg";
import cage3 from "@/assets/cage-b.jpg";
import cage4 from "@/assets/cage-c.jpg";
import cage5 from "@/assets/cage-d.jpg";
import window1 from "@/assets/win-0_title.jpg";
import window2 from "@/assets/win-1.jpg";
import window3 from "@/assets/win-3.jpg";
import window4 from "@/assets/win-4.jpg";
import doorT from "@/assets/door-t.jpg";
import doorA from "@/assets/door-a.jpg";
import doorB from "@/assets/door-b.jpg";
import doorC from "@/assets/door-c4.png";
import siemensLogo from "@/assets/siemens-healthineers-logo.svg";
import geLogo from "@/assets/ge-healthcare-logo.svg";
import philipsLogo from "@/assets/philips-logo.svg";
import fujifilmLogo from "@/assets/fujifilm-logo.svg";

type ItemKey = "cages" | "doors" | "windows";
const order: ItemKey[] = ["cages", "doors", "windows"];

const galleries: Record<ItemKey, string[]> = {
  cages: [cage1, cage2, cage3, cage4, cage5],
  doors: [doorT, doorA, doorB, doorC],
  windows: [window1, window2, window3, window4],
};

const manufacturerLogos: Record<string, { src: string; alt: string }> = {
  siemens: { src: siemensLogo, alt: "Siemens Healthineers" },
  ge: { src: geLogo, alt: "GE HealthCare" },
  philips: { src: philipsLogo, alt: "Philips" },
  fujifilm: { src: fujifilmLogo, alt: "Fujifilm Healthcare" },
};

const ProjectsSection = () => {
  const { t, locale } = useI18n();
  const [openKey, setOpenKey] = useState<ItemKey | null>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [showProjectInfo, setShowProjectInfo] = useState(false);

  const activeGallery = openKey ? galleries[openKey] : null;
  const isCagesGallery = openKey === "cages";
  const clients = isCagesGallery ? t.projects.clients : null;

  useEffect(() => {
    if (!carouselApi || openKey === null) {
      setShowProjectInfo(false);
      return;
    }
    let timeoutId: number | undefined;
    const revealProjectInfo = () => {
      setShowProjectInfo(false);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => setShowProjectInfo(true), 1000);
    };
    revealProjectInfo();
    carouselApi.on("select", revealProjectInfo);
    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      carouselApi.off("select", revealProjectInfo);
    };
  }, [carouselApi, openKey]);

  return (
    <section id="projects" className="bg-background py-20 md:py-28">
      <div className="container">
        <div className="mb-12 grid gap-4 md:grid-cols-12 md:gap-8">
          <h2 className="font-display text-2xl font-medium leading-tight md:col-span-4 md:text-3xl">
            {t.projects.title}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:col-span-8">
            {t.projects.description}
          </p>
        </div>

        <ManufacturersTicker />

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
          {order.map((key) => {
            const p = t.projects.items[key];
            const photos = galleries[key];
            return (
              <article key={key} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setOpenKey(key)}
                  aria-label={`${p.title}: ${t.projects.viewGallery}`}
                  className="block aspect-[4/5] cursor-zoom-in overflow-hidden rounded-md bg-secondary"
                >
                  <img src={photos[0]} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
                </button>
                <h3 className="mt-5 font-display text-lg font-medium">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.description}</p>
                <ul className="mt-4 space-y-1 border-t border-border pt-4 text-sm">
                  {p.specs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setOpenKey(key)}
                  className="mt-4 self-start text-sm font-medium text-accent underline underline-offset-4"
                >
                  {t.projects.viewGallery} ({photos.length})
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <Dialog open={openKey !== null} onOpenChange={(o) => !o && setOpenKey(null)}>
        <DialogContent
          className={`w-[calc(100vw-24px)] max-w-[calc(100vw-24px)] p-0 gap-0 border-0 md:w-[80vh] md:max-w-[90vw] md:h-[80vh] md:max-h-[90vw] md:overflow-hidden ${
            isCagesGallery
              ? "h-auto max-h-[calc(100dvh-32px)] overflow-y-auto"
              : "h-auto max-h-[calc(100dvh-96px)] overflow-y-auto"
          }`}
        >
          <DialogTitle className="sr-only">{openKey ? t.projects.items[openKey].title : ""}</DialogTitle>
          <Carousel setApi={setCarouselApi} className="relative h-auto w-full min-w-0 max-w-full overflow-visible md:h-full">
            <CarouselContent className="ml-0 h-auto w-full min-w-0 max-w-full md:h-full">
              {(activeGallery ?? []).map((src, idx) => {
                const project = clients?.[idx];
                const logo = project ? manufacturerLogos[project.mriManufacturer] : null;

                const isBorderGuard =
                  !!project &&
                  (project.name.includes("Державної прикордонної служби України") ||
                    project.name.includes("State Border Guard Service of Ukraine"));
                const displayName = isBorderGuard
                  ? locale === "uk"
                    ? "ГВМКЦ Державної прикордонної служби"
                    : "MMMCC of the State Border Guard Service"
                  : project?.name ?? "";

                return (
                  <CarouselItem
                    key={idx}
                    className="relative flex h-auto min-h-0 w-full min-w-0 max-w-full flex-col pl-0 md:block md:h-full"
                  >
                    <div className="relative flex w-full min-w-0 max-w-full flex-col md:block md:h-full">
                      <div className="relative flex w-full items-center justify-center bg-black/[0.02] md:block md:aspect-auto md:h-full md:max-h-none">
                        <img
                          src={src}
                          alt={`${openKey ? t.projects.items[openKey].title : ""} ${idx + 1}`}
                          className={`mx-auto block w-full object-contain md:h-full md:max-h-none md:w-full md:object-cover ${
                            isCagesGallery ? "h-full max-h-full" : "h-auto max-h-[65dvh]"
                          }`}
                        />

                        {project && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: showProjectInfo ? 1 : 0, y: showProjectInfo ? 0 : 8 }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 hidden md:bottom-6 md:left-6 md:right-6 md:block"
                          >
                            <div className="inline-block max-w-full rounded-md bg-white/70 px-4 py-3 shadow-lg backdrop-blur-sm md:px-5 md:py-4">
                              <p className="text-sm font-semibold leading-snug text-foreground md:text-base">{displayName}</p>
                              <p className="mt-1 text-xs text-muted-foreground md:text-sm">{project.location}</p>
                              {logo && (
                                <div className="mt-3 flex h-7 items-center md:h-9">
                                  <img src={logo.src} alt={logo.alt} className="h-full w-auto max-w-[110px] object-contain" />
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {project && (
                        <div className="flex-none bg-white px-5 py-4 shadow-sm md:hidden">
                          <p className="text-base font-semibold leading-snug text-foreground">{displayName}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{project.location}</p>
                          {logo && (
                            <div className="mt-3 flex h-9 items-center">
                              <img src={logo.src} alt={logo.alt} className="h-full w-auto max-w-[130px] object-contain" />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="!left-2 !top-1/2 !z-50 !-translate-y-1/2 md:!top-1/2" />
            <CarouselNext className="!right-2 !top-1/2 !z-50 !flex !-translate-y-1/2 md:!right-2 md:!top-1/2" />
          </Carousel>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProjectsSection;

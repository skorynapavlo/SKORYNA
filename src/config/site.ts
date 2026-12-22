import seo from "@/seo/seo.json";

export const site = {
  brand: seo.brand,
  email: seo.email,
  siteUrl: seo.siteUrl,
  // Add links here when you have them, e.g. { label: "LinkedIn", href: "https://linkedin.com/in/..." }
  socials: [] as { label: string; href: string }[],
};

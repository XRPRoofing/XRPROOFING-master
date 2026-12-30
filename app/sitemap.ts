import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { cities } from "@/lib/cities";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const corePages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/our-process`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/book`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/locations`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/phoenix-roofing`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/phoenix-foam-roofing`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const cityPages: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `${SITE_URL}/locations/${city.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const cityServicePages: MetadataRoute.Sitemap = cities.flatMap((city) =>
    services.filter((service) => city.featuredServices.includes(service.slug)).map((service) => ({
      url: `${SITE_URL}/locations/${city.slug}/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }))
  );

  const blogSlugs = [
    "how-to-check-arizona-roofer-license-roc",
    "phoenix-tile-roofs-fail-inside-out-underlayment-flashing-heat",
    "hidden-water-damage-mold-after-roof-leak-phoenix",
    "post-monsoon-roof-checklist-phoenix",
    "how-often-roof-inspection-phoenix",
    "september-30-deadline-final-roof-inspection-phoenix",
    "tile-roof-repair-lift-relay-or-replace-arizona",
    "shingles-vs-tile-after-monsoon-season-phoenix",
    "standing-seam-vs-corrugated-metal-roofing-arizona",
    "september-dry-window-monsoon-damage-repair-phoenix",
    "late-monsoon-september-roof-check-phoenix",
    "post-monsoon-debris-settled-flashing-phoenix",
    "phoenix-attic-ventilation-roof-damage",
    "phoenix-roof-thermal-expansion-damage",
    "foam-roofing-arizona",
    "post-monsoon-hidden-roof-damage-arizona",
    "roof-coatings-vs-roof-replacement-phoenix",
    "insurance-roof-claim-guide-arizona",
    "hoa-roofing-requirements-arizona",
    "commercial-roofing-pricing-phoenix",
    "storm-damage-roof-inspection-arizona",
    "roof-leak-repair-cost-arizona",
    "emergency-roof-repair-arizona",
    "how-to-prepare-your-roof-for-monsoon-season-arizona",
    "tile-vs-shingle-roofing-arizona",
    "signs-your-arizona-roof-needs-replacement",
    "how-arizona-uv-damages-your-roof",
    "understanding-arizona-roof-insurance-claims",
    "metal-roofing-phoenix-pros-cons",
  ];

  const blogPostPages: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...corePages, ...servicePages, ...cityPages, ...cityServicePages, ...blogPostPages];
}

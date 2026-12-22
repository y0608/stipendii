import type { MetadataRoute } from "next";
import { AUDIENCES, SITE_URL } from "@/lib/constants";
import { getScholarships, latestCheck, matchesAudience } from "@/lib/scholarships";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const all = getScholarships();
  const entry = (path: string, lastModified: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    priority,
  });
  return [
    entry("/", latestCheck(all), 1),
    ...AUDIENCES.map((a) =>
      entry(`${a.path}/`, latestCheck(all.filter((s) => matchesAudience(s, a.id))), 0.9)
    ),
    entry("/srokove/", latestCheck(all), 0.7),
    ...all.map((s) => entry(`/${s.slug}/`, s.lastChecked, 0.8)),
    entry("/za-saita/", "2026-12-22", 0.3),
    entry("/donations/", "2026-12-22", 0.2),
  ];
}

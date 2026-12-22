import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import { getScholarships } from "@/lib/scholarships";

export const dynamic = "force-static";

const x = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = [...getScholarships()]
    .sort((a, b) => b.lastChecked.localeCompare(a.lastChecked))
    .map(
      (s) => `    <item>
      <title>${x(s.name)}</title>
      <link>${SITE_URL}/${s.slug}/</link>
      <guid isPermaLink="false">${s.slug}-${s.deadline ?? s.lastChecked}</guid>
      <pubDate>${new Date(`${s.lastChecked}T08:00:00Z`).toUTCString()}</pubDate>
      <description>${x(s.summary)}</description>
    </item>`
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${x(SITE_NAME)}</title>
    <link>${SITE_URL}/</link>
    <description>${x(SITE_DESCRIPTION)}</description>
    <language>bg</language>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

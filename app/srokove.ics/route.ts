import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { getScholarships } from "@/lib/scholarships";

export const dynamic = "force-static";

const enc = new TextEncoder();

/** RFC 5545 line folding at 75 octets, without splitting a multi-byte character. */
function fold(line: string): string {
  const out: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (bytes + n > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = "";
      bytes = 0;
    }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join("\r\n ");
}

function esc(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

const ymd = (iso: string) => iso.replace(/-/g, "");

function nextDay(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function GET() {
  const events = getScholarships()
    .filter((s) => s.deadline)
    .flatMap((s) => [
      "BEGIN:VEVENT",
      `UID:${s.slug}-${s.deadline}@stipendii.yivanov.com`,
      `DTSTAMP:${ymd(s.lastChecked)}T000000Z`,
      `DTSTART;VALUE=DATE:${ymd(s.deadline!)}`,
      `DTEND;VALUE=DATE:${ymd(nextDay(s.deadline!))}`,
      `SUMMARY:${esc(`Срок: ${s.name}`)}`,
      `DESCRIPTION:${esc(`${s.summary}\n${SITE_URL}/${s.slug}/`)}`,
      `URL:${SITE_URL}/${s.slug}/`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${esc(`След 7 дни изтича срокът: ${s.name}`)}`,
      "TRIGGER:-P7D",
      "END:VALARM",
      "END:VEVENT",
    ]);

  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//yivanov//stipendii//BG",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${esc(`${SITE_NAME}: срокове`)}`,
    "X-WR-TIMEZONE:Europe/Sofia",
    "REFRESH-INTERVAL;VALUE=DURATION:P1D",
    ...events,
    "END:VCALENDAR",
  ]
    .map(fold)
    .join("\r\n");

  return new Response(`${body}\r\n`, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
}

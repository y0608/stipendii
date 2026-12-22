import Link from "next/link";
import { SITE_URL } from "@/lib/constants";
import { formatDate, MONTHS } from "@/lib/format";
import { createMetadata } from "@/lib/metadata";
import { getScholarships } from "@/lib/scholarships";
import { deadlineMonth } from "@/lib/status";

export const metadata = createMetadata({
  title: "Календар на сроковете за стипендии",
  description:
    "Кога изтичат сроковете за стипендии за ученици и студенти, месец по месец. Абонирайте се за календара и получавайте напомняне.",
  path: "/srokove/",
});

export default function DeadlinesPage() {
  const all = getScholarships();
  const months = MONTHS.map((name, i) => ({
    name,
    list: all
      .filter((s) => deadlineMonth(s) === i + 1)
      .sort((a, b) => (a.deadline ?? "").localeCompare(b.deadline ?? "")),
  }));
  const noDate = all.filter((s) => deadlineMonth(s) === null);

  return (
    <div className="mx-auto max-w-4xl px-5 pt-10 sm:px-8 sm:pt-14">
      <h1 className="font-display text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
        Календар на сроковете
      </h1>
      <p className="mt-5 max-w-[60ch] text-lg text-muted">
        Повечето стипендии се обявяват всяка година по едно и също време. Ако даден срок е минал,
        следващият обикновено е около същата дата догодина.
      </p>

      <section aria-labelledby="subscribe" className="mt-8 rounded-lg bg-tint p-6">
        <h2 id="subscribe" className="font-semibold">
          Абонирайте се за сроковете
        </h2>
        <p className="mt-1 text-muted">
          Добавете календара в Google Calendar или в календара на телефона. Новите срокове ще се
          появяват сами.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`webcal://${SITE_URL.replace(/^https:\/\//, "")}/srokove.ics`}
            className="inline-flex h-11 items-center rounded-md bg-pen px-5 font-medium text-paper hover:bg-pen-dark"
          >
            Абонирай се за календара
          </a>
          <a href="/srokove.ics" className="inline-flex h-11 items-center rounded-md border border-line px-4 hover:border-ink">
            Свали .ics файла
          </a>
        </div>
        <p className="mt-3 text-sm text-muted">
          В Google Calendar: Други календари, „От URL“, и поставете {SITE_URL}/srokove.ics
        </p>
      </section>

      <ol className="mt-12 space-y-10">
        {months.map((m) => (
          <li key={m.name}>
            <h2 className="font-display text-lg font-bold capitalize tracking-tight">{m.name}</h2>
            {m.list.length === 0 ? (
              <p className="mt-2 text-muted">Няма срокове.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {m.list.map((s) => (
                  <li key={s.slug} className="grid gap-x-6 py-3 sm:grid-cols-[11rem_1fr]">
                    <span className="num text-muted">
                      {s.deadline ? formatDate(s.deadline) : "обикновено този месец"}
                    </span>
                    <Link href={`/${s.slug}/`} className="link">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      {noDate.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-lg font-bold tracking-tight">Без общ срок</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {noDate.map((s) => (
              <li key={s.slug} className="grid gap-x-6 py-3 sm:grid-cols-[11rem_1fr]">
                <span className="text-muted">{s.rolling ?? "различен"}</span>
                <Link href={`/${s.slug}/`} className="link">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { RowAmount } from "@/components/amount";
import { JsonLd } from "@/components/json-ld";
import { SaveButton } from "@/components/save-button";
import { StatusLine } from "@/components/status-line";
import { AUDIENCES, LEVEL_LABELS, SITE_NAME, SITE_URL } from "@/lib/constants";
import { formatDate, formatMoney, MONTHS, PERIOD_LABELS } from "@/lib/format";
import { createMetadata } from "@/lib/metadata";
import { getScholarship, getScholarships } from "@/lib/scholarships";
import type { Scholarship } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return getScholarships().map((s) => ({ slug: s.slug }));
}

function headlineAmount(s: Scholarship): string | null {
  if (s.amounts.length === 0) return null;
  const top = s.amounts.reduce((a, b) => (b.value > a.value ? b : a));
  const prefix = s.amounts.length > 1 || top.label?.startsWith("до") ? "до " : "";
  return `${prefix}${formatMoney(top)} ${PERIOD_LABELS[top.period]}`;
}

function deadlineShort(s: Scholarship): string | null {
  if (s.deadline) {
    const [y, m, d] = s.deadline.split("-");
    return `срок ${d}.${m}.${y}`;
  }
  if (s.expectedMonth) return `срок през ${MONTHS[s.expectedMonth - 1]}`;
  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getScholarship((await params).slug);
  if (!s) return {};
  const bits = [headlineAmount(s), deadlineShort(s)].filter(Boolean).join(", ");
  return createMetadata({
    title: bits ? `${s.name}: ${bits}` : s.name,
    description: `${s.summary} Условия, документи и как се кандидатства.`,
    path: `/${s.slug}/`,
  });
}

function host(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

export default async function ScholarshipPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getScholarship((await params).slug);
  if (!s) notFound();

  const audience = AUDIENCES.find((a) => (a.id === "abroad" ? s.abroad : s.levels.includes(a.id as never)))!;
  const related = getScholarships()
    .filter((o) => o.slug !== s.slug && o.levels.some((l) => s.levels.includes(l)))
    .slice(0, 4);

  return (
    <article className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
      <nav aria-label="Път" className="text-[0.95rem] text-muted">
        <Link href="/" className="hover:text-ink">
          {SITE_NAME}
        </Link>
        <span aria-hidden className="mx-2">/</span>
        <Link href={`${audience.path}/`} className="hover:text-ink">
          {audience.label}
        </Link>
      </nav>

      <h1 className="mt-4 max-w-[24ch] font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.6rem]">
        {s.name}
      </h1>
      <p className="mt-3 text-lg text-muted">
        {s.providerUrl ? (
          <a href={s.providerUrl} className="hover:text-ink" rel="noopener">
            {s.provider}
          </a>
        ) : (
          s.provider
        )}
      </p>
      <p className="mt-5 max-w-[62ch] text-lg">{s.summary}</p>

      <dl className="mt-10 grid gap-y-8 border-y border-line py-8 sm:grid-cols-3 sm:gap-x-10 sm:divide-x sm:divide-line">
        <div>
          <dt className="text-[0.95rem] text-muted">Краен срок</dt>
          <dd className="mt-1">
            {s.deadline ? (
              <span className="num font-display text-2xl font-bold tracking-tight">{formatDate(s.deadline)}</span>
            ) : s.expectedMonth ? (
              <span className="font-display text-2xl font-bold tracking-tight">Обикновено през {MONTHS[s.expectedMonth - 1]}</span>
            ) : (
              <span className="font-display text-2xl font-bold tracking-tight">{s.rolling ?? "Няма общ срок"}</span>
            )}
            {s.opens && <span className="mt-1 block text-muted">Прием от {formatDate(s.opens)}</span>}
            <StatusLine s={s} className="mt-2" />
          </dd>
        </div>
        <div className="sm:pl-10">
          <dt className="text-[0.95rem] text-muted">Сума</dt>
          <dd className="mt-1">
            {s.amounts.length === 0 ? (
              <span className="text-lg">{s.amountNote}</span>
            ) : (
              <ul className="space-y-2">
                {s.amounts.map((a, i) => (
                  <li key={i}>
                    <span className="num font-display text-2xl font-bold tracking-tight">
                      <span className={i === 0 ? "marker" : ""}>{formatMoney(a)}</span>
                    </span>{" "}
                    <span className="text-muted">{PERIOD_LABELS[a.period]}</span>
                    {a.label && !a.label.startsWith("до") && (
                      <span className="block text-[0.95rem] text-muted">{a.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {s.amounts.length > 0 && s.amountNote && <p className="mt-2 text-muted">{s.amountNote}</p>}
          </dd>
        </div>
        <div className="sm:pl-10">
          <dt className="text-[0.95rem] text-muted">За кого</dt>
          <dd className="mt-1 text-lg">
            {s.levels.map((l) => LEVEL_LABELS[l]).join(", ")}
            {s.abroad && <span className="block text-muted">Обучение в чужбина</span>}
            {s.fields.length > 0 && <span className="mt-1 block text-[0.95rem] text-muted">{s.fields.join(", ")}</span>}
          </dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={s.sourceUrl}
          rel="noopener"
          className="inline-flex h-11 items-center rounded-md bg-pen px-5 font-medium text-paper hover:bg-pen-dark"
        >
          Отвори официалната обява
        </a>
        <SaveButton slug={s.slug} />
      </div>

      <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="max-w-[66ch] space-y-12">
          <Section title="Кой може да кандидатства">
            <ul className="list-disc space-y-2 pl-5 marker:text-muted">
              {s.criteria.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Section>

          <Section title="Как се кандидатства">
            <div className="space-y-3">
              {s.howToApply.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.deadlineNote && <p>{s.deadlineNote}</p>}
            </div>
          </Section>

          {s.documents.length > 0 && (
            <Section title="Документи">
              <ul className="list-disc space-y-2 pl-5 marker:text-muted">
                {s.documents.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </Section>
          )}

          {(s.count || s.duration) && (
            <Section title="Брой и продължителност">
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                {s.count && (
                  <>
                    <dt className="text-muted">Брой</dt>
                    <dd>{s.count}</dd>
                  </>
                )}
                {s.duration && (
                  <>
                    <dt className="text-muted">Продължителност</dt>
                    <dd>{s.duration}</dd>
                  </>
                )}
              </dl>
            </Section>
          )}
        </div>

        <aside className="h-fit rounded-lg bg-tint p-6 text-[0.95rem] lg:sticky lg:top-6">
          <p className="font-medium">
            Проверено на {formatDate(s.lastChecked)}
          </p>
          <p className="mt-2 text-muted">
            Източник:{" "}
            <a href={s.sourceUrl} rel="noopener" className="link break-all">
              {host(s.sourceUrl)}
            </a>
          </p>
          <p className="mt-3 text-muted">
            Условията и сроковете се сменят всяка година. Прочетете официалната обява, преди да
            кандидатствате.
          </p>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-20">
          <h2 id="related" className="font-display text-xl font-bold tracking-tight">
            Още стипендии за {audience.label.toLowerCase()}
          </h2>
          <ul className="mt-4 divide-y divide-line border-t border-line">
            {related.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/${o.slug}/`}
                  className="-mx-3 flex items-center justify-between gap-6 rounded-md px-3 py-4 hover:bg-tint"
                >
                  <span>
                    <span className="block font-semibold">{o.name}</span>
                    <span className="text-[0.95rem] text-muted">{o.provider}</span>
                  </span>
                  <span className="hidden shrink-0 sm:block">
                    <RowAmount s={o} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "MonetaryGrant",
              name: s.name,
              description: s.summary,
              url: `${SITE_URL}/${s.slug}/`,
              sameAs: s.sourceUrl,
              funder: { "@type": "Organization", name: s.provider, ...(s.providerUrl && { url: s.providerUrl }) },
              ...(s.amounts[0] && {
                amount: { "@type": "MonetaryAmount", value: s.amounts[0].value, currency: s.amounts[0].currency },
              }),
              dateModified: s.lastChecked,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: audience.title, item: `${SITE_URL}${audience.path}/` },
                { "@type": "ListItem", position: 3, name: s.name, item: `${SITE_URL}/${s.slug}/` },
              ],
            },
          ],
        }}
      />
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 leading-relaxed">{children}</div>
    </section>
  );
}

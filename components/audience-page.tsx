import Link from "next/link";
import { Catalogue } from "@/components/catalogue";
import { JsonLd } from "@/components/json-ld";
import { AUDIENCES, SITE_NAME, SITE_URL, type Audience } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
import { getScholarships, matchesAudience } from "@/lib/scholarships";

export function audienceMetadata(id: Audience) {
  const a = AUDIENCES.find((x) => x.id === id)!;
  const count = getScholarships().filter((s) => matchesAudience(s, id)).length;
  return createMetadata({
    title: `${a.title} 2027: срокове, суми и условия`,
    description: `${count} стипендии. ${a.intro}`,
    path: `${a.path}/`,
  });
}

export function AudiencePage({ id }: { id: Audience }) {
  const a = AUDIENCES.find((x) => x.id === id)!;
  const list = getScholarships().filter((s) => matchesAudience(s, id));
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
      <nav aria-label="Път" className="text-[0.95rem] text-muted">
        <Link href="/" className="hover:text-ink">
          {SITE_NAME}
        </Link>
        <span aria-hidden className="mx-2">/</span>
        <span>{a.label}</span>
      </nav>
      <h1 className="mt-4 max-w-[20ch] font-display text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
        {a.title}
      </h1>
      <p className="mt-5 max-w-[60ch] text-lg text-muted">{a.intro}</p>
      <div className="mt-12">
        <Catalogue scholarships={list} audience={id} />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: a.title, item: `${SITE_URL}${a.path}/` },
              ],
            },
            {
              "@type": "ItemList",
              name: a.title,
              itemListElement: list.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `${SITE_URL}/${s.slug}/`,
                name: s.name,
              })),
            },
          ],
        }}
      />
    </div>
  );
}

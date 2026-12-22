import { Catalogue } from "@/components/catalogue";
import { JsonLd } from "@/components/json-ld";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import { getScholarships } from "@/lib/scholarships";

export default function Home() {
  const scholarships = getScholarships();
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-16">
      <h1 className="max-w-[16ch] font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
        Стипендии за ученици и студенти
      </h1>
      <p className="mt-5 max-w-[56ch] text-lg text-muted">
        {scholarships.length} стипендии от фондации, институции и държавата, със срокове, суми и
        условия. Всяка има връзка към официалната обява.
      </p>
      <div className="mt-12">
        <Catalogue scholarships={scholarships} />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          description: SITE_DESCRIPTION,
          inLanguage: "bg",
        }}
      />
    </div>
  );
}

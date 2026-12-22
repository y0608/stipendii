# Стипендии: plan

A free catalogue of scholarships for Bulgarian pupils and students. It covers every open call in one place, with deadlines, amounts and criteria, and you can filter it for your situation. Drafted 2026-12-22.

Same approach as LZ Академия: no accounts, no backend. The data is JSON files in the repo, every page is prerendered, and anything personal (saved scholarships, filters) stays in the browser.

## Name and URL

- **URL:** `stipendii.yivanov.com` (a personal project, so it sits on the personal domain). The keyword is in the host name, and it's easy to say out loud and type.
- **Brand on the page:** "Стипендии", with the tagline "Всички стипендии за ученици и студенти на едно място".
- Rejected: an English name like "Scholarships BG" (the audience searches in Bulgarian), and a clever name (it says nothing in search results).

## Who it's for

1. Pupils in grades 8–12 and their parents.
2. Bachelor's, master's and PhD students in Bulgaria.
3. Bulgarians who want to study abroad (Fulbright, DAAD, Erasmus+ and others). Add this after 1 and 2 work.

## Data model (`content/scholarships/<slug>.json`)

| Field | Notes |
| --- | --- |
| `slug` | Stable, without a year (`bnb`, `burov-uchenici`), so links and rankings carry over year after year |
| `name`, `provider`, `providerUrl` | |
| `level[]` | `uchenik`, `bakalavar`, `magistar`, `doktorant` |
| `fields[]` | e.g. `ikonomika`, `it`, `medicina`, `vsichki` |
| `amount` | `{ value, currency, period }` (`month`, `year`, `once`) |
| `criteria` | min grade, max age, social or income criteria, region, other, all in short plain text |
| `opens`, `deadline` | ISO dates. `deadline: null` means open all year or not yet announced |
| `recurring` | the month it usually opens, used to show "очаква се през март" between calls |
| `howToApply`, `documents[]` | short steps |
| `sourceUrl` | the official announcement. Required: nothing goes live without it |
| `lastChecked` | date someone checked the source. Shown on the page |

Work out whether a call is open, closing soon or closed **in the browser** from today's date, so a static build never shows a closed call as open (this is the rebuild problem from lz).

## Pages

| URL | What it does |
| --- | --- |
| `/` | Search with filters (level, field, amount, "отворени сега"), and a "closing soon" strip |
| `/[slug]` | One scholarship: amount, deadline with a countdown, criteria, how to apply, source link, last-checked date |
| `/za-uchenici`, `/za-studenti`, `/za-magistri`, `/za-doktoranti` | Landing pages for each level (these are the main search targets) |
| `/oblast/[field]` | For each field: икономика, IT, медицина, право… |
| `/srokove` | Calendar of every deadline, plus an `.ics` feed people can subscribe to |
| `/zapazeni` | Saved scholarships (localStorage), noindex |
| `/blog/[slug]` | Guides: how to write a motivation letter, which documents you need, the yearly roundups |
| `/donations` | Same as lz |
| `/rss.xml` | New and updated scholarships |

## SEO

**What people search for** (check the volumes in Google Keyword Planner or Search Console once it's live):
- the provider's name: "стипендия БНБ", "стипендия Буров", "стипендии Америка за България";
- by level: "стипендии за ученици", "стипендии за студенти 2027", "стипендии за магистри";
- by situation: "социални стипендии", "стипендии за отличници", "стипендии за студенти в чужбина".

**On the page**
- Title pattern: `Стипендия на БНБ 2027: до 511 € месечно, срок 15.03 | Стипендии`. Put the year, the amount and the deadline in the title because that's what people click on. Update the year in the title every season, but keep the slug.
- One H1 per page, and the key facts in the first 150 words (amount, deadline, who can apply).
- Bulgarian only, `lang="bg"`, and canonical URLs.
- Show a visible "Проверено на 22.12.2026" date on every scholarship. Freshness is the selling point, so put it in `dateModified` and in the sitemap `lastmod` too.

**Structured data**
- `MonetaryGrant` (schema.org) on each scholarship page, with `funder`, `amount` and `url`.
- `BreadcrumbList` on every page, `ItemList` on the level and field pages, and `Article` on blog posts.
- Skip `FAQPage`: Google now shows FAQ rich results only for government and health sites.

**Technical** (copy from lz)
- Static, fast, with an OG image for each scholarship generated from its amount and deadline (people share these in Facebook groups).
- `sitemap.xml` with real `lastmod`, `robots.txt`, and Search Console set up from day one.

**Links and distribution** (most of the ranking will come from here)
- University career centres and student councils (СУ, УНСС, ТУ, НБУ, медицински университети…).
- School counsellors and the "кандидатстване" Facebook groups for pupils and parents.
- Ask the providers to link to their own page in the catalogue ("вижте и други стипендии").
- Make the `.ics` calendar and the RSS feed the reason to come back. A deadline reminder is what brings people back.

## Sources to collect first

Before entering any of these, check the current call on the provider's own site. Some are found, some still need checking.

- **Found in search:** БНБ (master's and PhD, 2027 call), Фондация „Подкрепа за образование" (€1,500 a year, deadline 31.01.2027), Фондация „Атанас Буров" (pupils and students), Америка за България (pupils in grades 9–12).
- **To check:** state scholarships under ПМС 90 (each university's merit and social scholarships), the МОН programme for gifted children, municipal scholarships (Sofia, Plovdiv, Varna…), university and faculty calls (the СУ, НБУ and УНСС pages list them), company scholarships, and later Fulbright, DAAD, Erasmus+ and Chevening for studying abroad.

Goal for launch: **40–60 entries**, each with a source and a last-checked date. A smaller list that's correct beats a big list that's stale.

## Upkeep

- Once a month, go through the `sourceUrl` of every call that opens in the next 60 days.
- A script that flags entries with `lastChecked` older than 90 days, and links that return 404 (same as lz's `validate:questions`).
- A "Знаете стипендия, която липсва?" link to a prefilled email or a Google Form. No backend.

## Progress (2026-12-22)

Done: steps 1–4 and 6 (skeleton, schema and validation, home and scholarship and level pages, SEO, deadlines page with `.ics` and RSS). 16 entries so far. Running locally; not yet deployed.

## Steps

1. Copy the lz skeleton: Next.js, Tailwind, the static setup, the donations page, the blog. Strip out the question code.
2. Data schema, a validation script, and the first 15 entries.
3. The home page with filters, the scholarship page, and the level pages.
4. SEO: metadata, JSON-LD, sitemap, OG images.
5. Reach 40–60 entries, then launch on `stipendii.yivanov.com` and set up Search Console.
6. The `/srokove` page, the `.ics` feed and RSS.
7. Outreach to career centres and groups, and the first blog post ("Стипендии 2027: пълен списък").

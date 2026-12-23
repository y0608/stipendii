# Стипендии

A free catalogue of scholarships for Bulgarian pupils and students, at `https://stipendii.yivanov.com`. It has deadlines, amounts, criteria and how to apply, and every entry links to the official announcement. The UI is in Bulgarian.

It has no accounts and no backend. Every page is prerendered by Next.js (`output: "export"`) and hosted on GitHub Pages. Whether a call is open is worked out in the browser from the visitor's date, so the static HTML never shows a closed call as open. Saved scholarships live in `localStorage`.

## Commands

```bash
pnpm install
pnpm dev        # http://localhost:3006
pnpm validate   # checks content/scholarships/*.json
pnpm build      # static site in out/ (runs scripts/postbuild.mjs)
pnpm check      # lint + validate + build
```

## Adding or updating a scholarship

One JSON file per scholarship in `content/scholarships/`, named after its `slug`. Fields are typed in `lib/types.ts`. Rules:

- Write only what the official announcement says. `sourceUrl` points to it, and `lastChecked` is the date you read it.
- `deadline: null` needs `expectedMonth` (usual month), `rolling` (e.g. "Всеки семестър") or `deadlineNote`.
- No amount in numbers: leave `amounts` empty and set `amountNote` and `amountShort`.
- Keep the `slug` the same from year to year, so links and search rankings carry over.

`pnpm validate` warns about entries not checked in 90 days.

## Deploy

`.github/workflows/deploy.yml` builds and publishes `out/` to GitHub Pages on every push to `main`. `public/CNAME` sets the custom domain.

## Notes

- Share images: Next writes them as extensionless `opengraph-image` files, which GitHub Pages would serve with the wrong type. `scripts/postbuild.mjs` renames them to `.png` and fixes the links.
- The display font (Unbounded) has Bulgarian-locale letterforms. `globals.css` turns them off (`"locl" 0`) for legibility.

## License

Copyright 2026 Yoan Ivanov (https://yivanov.com).

- Code: open source under the [GNU AGPL 3.0](LICENSE): you can use, change and share it, and if you distribute a changed version or let others use one over a network, you must share its source under the same license.
- Scholarship entries in `content/scholarships/`: not for commercial use, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Text quoted from the official announcements belongs to its authors.

import Link from "next/link";

const NAV = [
  { href: "/srokove/", label: "Срокове" },
  { href: "/zapazeni/", label: "Запазени" },
  { href: "/za-saita/", label: "За сайта" },
];

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
        <Link href="/" className="font-display text-lg font-extrabold tracking-tight text-ink">
          Стипендии
        </Link>
        <nav aria-label="Основна навигация">
          <ul className="flex gap-5 text-[0.95rem] text-muted">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

import Link from "next/link";
import { AUDIENCES } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-tint">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 text-[0.95rem] text-muted sm:grid-cols-[1fr_auto_auto] sm:px-8">
        <p className="max-w-[46ch]">
          Безплатен каталог на стипендиите в България. Всяка стипендия има връзка към официалния
          източник и дата на последната проверка.
        </p>
        <ul className="space-y-1.5">
          {AUDIENCES.map((a) => (
            <li key={a.id}>
              <Link href={`${a.path}/`} className="hover:text-ink">
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-1.5">
          <li>
            <Link href="/srokove/" className="hover:text-ink">
              Календар на сроковете
            </Link>
          </li>
          <li>
            <Link href="/za-saita/" className="hover:text-ink">
              За сайта
            </Link>
          </li>
          <li>
            <Link href="/donations/" className="hover:text-ink">
              Подкрепи сайта
            </Link>
          </li>
          <li>
            <a href="/rss.xml" className="hover:text-ink">
              RSS
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

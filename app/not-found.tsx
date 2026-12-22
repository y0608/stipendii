import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-16 sm:px-8">
      <h1 className="font-display text-3xl font-extrabold tracking-tight">Няма такава страница</h1>
      <p className="mt-4 text-lg text-muted">Стипендията може да е преместена или адресът да е сгрешен.</p>
      <Link href="/" className="link mt-6 inline-block text-lg">
        Към всички стипендии
      </Link>
    </div>
  );
}

import { REVOLUT_URL } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Подкрепи сайта",
  description:
    "Каталогът на стипендиите е безплатен. Ако ви е помогнал да намерите стипендия, можете да подкрепите поддръжката му с доброволно дарение.",
  path: "/donations/",
});

export default function DonationsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-10 sm:px-8 sm:pt-14">
      <h1 className="font-display text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
        Подкрепи сайта
      </h1>
      <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed">
        <p>
          Каталогът е безплатен и ще остане такъв. Поддръжката му е най-вече време: всяка есен
          проверяваме обявите на фондациите и университетите и обновяваме сроковете.
        </p>
        <p>
          Ако сайтът ви е помогнал да намерите или да получите стипендия, можете да направите
          доброволно дарение.
        </p>
      </div>

      <section aria-labelledby="how" className="mt-8 rounded-lg bg-tint p-6">
        <h2 id="how" className="font-semibold">
          Дарение чрез Revolut
        </h2>
        <p className="mt-1 text-muted">Превод без такси или плащане с карта, Apple Pay или Google Pay.</p>
        <a
          href={REVOLUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex h-11 items-center rounded-md bg-pen px-5 font-medium text-paper hover:bg-pen-dark"
        >
          Дари чрез Revolut
        </a>
      </section>

      <section aria-labelledby="info" className="mt-10">
        <h2 id="info" className="font-display text-xl font-bold tracking-tight">
          Прозрачност
        </h2>
        <ul className="mt-4 max-w-[62ch] list-disc space-y-3 pl-5 leading-relaxed marker:text-muted">
          <li>
            Даренията са доброволни и не отключват допълнителни функции или съдържание.
          </li>
          <li>
            Сайтът е личен некомерсиален проект на физическо лице, а не на организация с
            нестопанска цел в обществена полза. Даренията не дават право на данъчни облекчения и за
            тях не се издават фактури.
          </li>
        </ul>
      </section>
    </div>
  );
}

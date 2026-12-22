import { SUGGEST_URL } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
import { getScholarships } from "@/lib/scholarships";

export const metadata = createMetadata({
  title: "За сайта",
  description: "Как събираме и проверяваме стипендиите в каталога и как да добавите липсваща стипендия.",
  path: "/za-saita/",
});

export default function AboutPage() {
  const count = getScholarships().length;
  return (
    <div className="mx-auto max-w-3xl px-5 pt-10 sm:px-8 sm:pt-14">
      <h1 className="font-display text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
        За сайта
      </h1>
      <div className="mt-6 max-w-[64ch] space-y-5 text-lg leading-relaxed">
        <p>
          Информацията за стипендиите в България е разпръсната по сайтовете на фондации,
          университети и институции. Тук са събрани {count} от тях, с крайните срокове, сумите и
          условията, за да не се налага да ги търсите поотделно.
        </p>
        <h2 className="pt-4 font-display text-xl font-bold tracking-tight">Как проверяваме</h2>
        <ul className="list-disc space-y-2 pl-5 marker:text-muted">
          <li>Всяка стипендия има връзка към официалната обява на организацията, която я дава.</li>
          <li>Записваме само това, което пише в обявата. Когато нещо не е посочено, не го допълваме.</li>
          <li>На всяка стипендия има дата на последната проверка.</li>
          <li>
            Дали приемът е отворен, се изчислява в браузъра ви по днешната дата, затова не виждате
            изтекъл срок като отворен.
          </li>
        </ul>
        <h2 className="pt-4 font-display text-xl font-bold tracking-tight">Липсва стипендия?</h2>
        <p>
          Ако знаете стипендия, която я няма тук, или срок, който се е променил,{" "}
          <a href={SUGGEST_URL} className="link" rel="noopener">
            пишете ни
          </a>{" "}
          с връзка към обявата.
        </p>
        <p className="text-muted">
          Сайтът е безплатен и няма регистрация. Запазените стипендии се пазят само във вашия
          браузър.
        </p>
      </div>
    </div>
  );
}

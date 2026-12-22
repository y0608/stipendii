import type { Level } from "@/lib/types";

export const SITE_NAME = "Стипендии";
export const SITE_URL = "https://stipendii.yivanov.com";
export const SITE_DESCRIPTION =
  "Всички стипендии за ученици и студенти в България на едно място: срокове, суми, условия и как се кандидатства.";
export const REVOLUT_URL = "https://revolut.me/yoan1/pocket/t4c5MVspH5";

export const LEVELS: Level[] = ["uchenik", "bakalavar", "magistar", "doktorant"];

export const LEVEL_LABELS: Record<Level, string> = {
  uchenik: "Ученици",
  bakalavar: "Студенти",
  magistar: "Магистри",
  doktorant: "Докторанти",
};

/** Landing page for each level, plus one for studying abroad. */
export type Audience = Level | "abroad";

export const AUDIENCES: {
  id: Audience;
  path: string;
  title: string;
  label: string;
  intro: string;
}[] = [
  {
    id: "uchenik",
    path: "/za-uchenici",
    title: "Стипендии за ученици",
    label: "Ученици",
    intro:
      "Стипендии от фондации и програми за ученици от 8. до 12. клас: за отличен успех, олимпиади, изкуства и за деца в трудно положение.",
  },
  {
    id: "bakalavar",
    path: "/za-studenti",
    title: "Стипендии за студенти",
    label: "Студенти",
    intro:
      "Стипендии за бакалаври в български университети: държавните стипендии за успех и стипендиите на фондации и институции.",
  },
  {
    id: "magistar",
    path: "/za-magistri",
    title: "Стипендии за магистри",
    label: "Магистри",
    intro:
      "Стипендии за магистърска програма в България и в чужбина, от БНБ и фондации до „Фулбрайт“, „Чевнинг“ и DAAD.",
  },
  {
    id: "doktorant",
    path: "/za-doktoranti",
    title: "Стипендии за докторанти",
    label: "Докторанти",
    intro: "Стипендии за докторанти в редовна форма в България и в чужбина.",
  },
  {
    id: "abroad",
    path: "/v-chuzhbina",
    title: "Стипендии за обучение в чужбина",
    label: "В чужбина",
    intro:
      "Стипендии за български граждани за магистратура или докторантура в САЩ, Великобритания и Германия.",
  },
];

/** Where visitors report a missing or outdated scholarship. */
export const SUGGEST_URL = "https://github.com/y0608/stipendii/issues/new";

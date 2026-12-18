import { useTranslation } from "react-i18next";
import { Glass } from "../ui";
import experiencesJson from "../data/json/experiences.json";
import type { ExperienceType } from "../Types/ExperienceType";
import { useIsPt, useL } from "../hooks/useL";
import { ExperienceDescription } from "./ExperienceDescription";

const GROUP_ORDER: { key: string; title: "expTitle" | "eduTitle" | "volTitle" }[] = [
  { key: "Trabalho", title: "expTitle" },
  { key: "Estudo", title: "eduTitle" },
  { key: "Voluntariado", title: "volTitle" },
];

const MONTHS = {
  pt: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

/** "MM/YYYY" → "Jan 2026" no idioma atual; "YYYY" fica só o ano. */
function formatMonthYear(value: string, pt: boolean): string {
  if (!value.includes("/")) return value;
  const [m, y] = value.split("/");
  return `${MONTHS[pt ? "pt" : "en"][Number(m) - 1] ?? m} ${y}`;
}

function isFuture(value: string) {
  const [m, y] = value.includes("/") ? value.split("/").map(Number) : [1, Number(value)];
  return new Date(y, m - 1, 1) > new Date();
}

function formatRange(e: ExperienceType, pt: boolean, now: string) {
  const start = formatMonthYear(e.startDate, pt);
  if (!e.finalDate) return `${start} – ${now}`;
  const end = formatMonthYear(e.finalDate, pt);
  return end === start ? start : `${start} – ${end}`;
}

export function Timeline() {
  const { t } = useTranslation();
  const l = useL();
  const pt = useIsPt();
  const items = experiencesJson as ExperienceType[];
  const groups = GROUP_ORDER.map((g) => ({ ...g, items: items.filter((e) => e.type.pt === g.key) })).filter((g) => g.items.length);
  // tipos que não estão na lista fixa (criados pelo admin) aparecem no final com o próprio nome
  const known = new Set(GROUP_ORDER.map((g) => g.key));
  const extras = [...new Set(items.filter((e) => !known.has(e.type.pt)).map((e) => e.type.pt))];

  const renderGroup = (title: string, list: ExperienceType[]) => (
    <div key={title}>
      <h2 className="sub">{title}</h2>
      <div className="tl">
        {list.map((e) => (
          <Glass className="tr" key={e.id}>
            <small>
              {formatRange(e, pt, t("site.now"))}
              {e.finalDate && isFuture(e.finalDate) && <span className="dot-e">({t("site.expected")})</span>}
            </small>
            <div>
              <h3>{l(e.role)} · {l(e.company)}</h3>
              <ExperienceDescription text={l(e.description)} />
            </div>
          </Glass>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {groups.map((g) => renderGroup(t(`site.${g.title}`), g.items))}
      {extras.map((x) => renderGroup(l(items.find((e) => e.type.pt === x)!.type), items.filter((e) => e.type.pt === x)))}
    </>
  );
}

import { useTranslation } from "react-i18next";
import { Section, SectionHead } from "../ui";
import processJson from "../data/json/process.json";
import type { TextItem } from "../Types/TextItem";
import { useL } from "../hooks/useL";

export function ProcessSection() {
  const { t } = useTranslation();
  const l = useL();
  return (
    <Section>
      <SectionHead eyebrow={t("site.prEy")} title={t("site.prTitle")} />
      <ol className="pr">
        {(processJson as TextItem[]).map((s) => (
          <li className="step" key={l(s.title)}><h3>{l(s.title)}</h3><p>{l(s.description)}</p></li>
        ))}
      </ol>
    </Section>
  );
}

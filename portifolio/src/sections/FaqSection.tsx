import { useTranslation } from "react-i18next";
import { Glass, Section, SectionHead } from "../ui";
import faqJson from "../data/json/faq.json";
import type { TextItem } from "../Types/TextItem";
import { useL } from "../hooks/useL";

export function FaqSection() {
  const { t } = useTranslation();
  const l = useL();
  return (
    <Section>
      <SectionHead eyebrow={t("site.faqEy")} title={t("site.faqTitle")} />
      <div className="faq">
        {(faqJson as TextItem[]).map((f) => (
          <Glass as="details" key={l(f.title)}><summary>{l(f.title)}</summary><p>{l(f.description)}</p></Glass>
        ))}
      </div>
    </Section>
  );
}

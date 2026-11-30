import { useTranslation } from "react-i18next";
import { Glass, Section, SectionHead } from "../ui";
import servicesJson from "../data/json/services.json";
import type { ServiceItem } from "../Types/ServiceType";
import { resolveServiceIcon } from "../lib/iconRegistry";
import { whatsappUrl } from "../lib/contact";
import { useL } from "../hooks/useL";

export function ServicesSection() {
  const { t } = useTranslation();
  const l = useL();
  return (
    <Section from="servicos">
      <SectionHead eyebrow={t("site.svcEy")} title={t("site.svcTitle")} lead={t("site.svcIntro")} />
      <div className="sv">
        {(servicesJson as ServiceItem[]).map((s) => {
          const Icon = resolveServiceIcon(s.iconName);
          return (
            <Glass as="article" className="sc" key={l(s.title)}>
              {s.image ? (
                <img src={s.image} alt="" width={171} height={150} loading="lazy" />
              ) : (
                <div className="ico-fallback"><Icon /></div>
              )}
              <h3>{l(s.title)}</h3>
              <p>{l(s.description)}</p>
              <a className="lnk" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{t("site.quote")} →</a>
            </Glass>
          );
        })}
      </div>
    </Section>
  );
}

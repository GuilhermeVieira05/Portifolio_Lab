import { useTranslation } from "react-i18next";
import { Btn, Glass, Section } from "../ui";
import { userData } from "../data/userData";
import { whatsappUrl } from "../lib/contact";
import { useL } from "../hooks/useL";
import { Timeline } from "./Timeline";

export function AboutSection() {
  const { t } = useTranslation();
  const l = useL();
  const paragraphs = l(userData.desc).split(/\n{2,}/).filter(Boolean);
  return (
    <Section from="sobre">
      <div className="ab">
        <Glass className="ph">
          <span>{userData.name}</span>
          <div className="me"><img src={userData.img} alt={t("site.photoAlt")} width={480} height={480} /></div>
          <span>{t("site.photoCap")}</span>
        </Glass>
        <div>
          <p className="eyebrow">{t("site.aboutEy")}</p>
          <h1 className="h2">{t("site.aboutTitle")}</h1>
          {paragraphs.map((p, i) => <p key={i} className="lead" style={{ marginTop: i === 0 ? 20 : 14 }}>{p}</p>)}
          <div className="btns">
            <Btn href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{t("site.cta")} →</Btn>
            <Btn variant="ghost" href={l(userData.curriculo)} target="_blank" rel="noopener noreferrer" download>{t("site.cv")}</Btn>
          </div>
          <Timeline />
        </div>
      </div>
    </Section>
  );
}

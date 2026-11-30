import { useTranslation } from "react-i18next";
import { Btn } from "../ui";
import { whatsappUrl } from "../lib/contact";
import { Hero3D } from "./Hero3D";

export function HeroSection() {
  const { t } = useTranslation();
  const trust = t("site.trust", { returnObjects: true }) as string[];
  return (
    <section className="hero" data-from="hero">
      <div className="hi">
        <div>
          <p className="pill"><span className="live" />{t("site.avail")}</p>
          <h1 className="h1">{t("site.h1a")} <span className="grad">{t("site.h1b")}</span></h1>
          <p className="lead">{t("site.lead")}</p>
          <div className="btns">
            <Btn href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{t("site.cta")} →</Btn>
            <Btn variant="ghost" to="/projetos">{t("site.seeWork")}</Btn>
          </div>
          <ul className="meta">{trust.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <Hero3D />
      </div>
    </section>
  );
}

import { useTranslation } from "react-i18next";
import { Btn, Glass } from "../ui";
import { mailtoUrl, whatsappUrl } from "../lib/contact";

export function CtaBand() {
  const { t } = useTranslation();
  return (
    <section className="sec" data-from="cta">
      <Glass className="cta">
        <div>
          <h2 className="h2">{t("site.ctaTitle")}</h2>
          <p>{t("site.ctaText")}</p>
          <div className="btns">
            <Btn href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{t("site.wa")} →</Btn>
            <Btn variant="ghost" href={mailtoUrl()}>{t("site.mailBtn")}</Btn>
          </div>
        </div>
        <img src="/3d/chat.png" alt="" width={420} height={420} loading="lazy" />
      </Glass>
    </section>
  );
}

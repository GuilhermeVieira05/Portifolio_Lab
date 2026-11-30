import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Nav } from "./Nav";
import { SiteFooter } from "./SiteFooter";
import { whatsappUrl } from "../lib/contact";
import { useAnalytics } from "../lib/useAnalytics";

/** Casca única de todas as páginas públicas: fundo, nav, conteúdo e rodapé. */
export function SiteLayout() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();

  useAnalytics();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  useEffect(() => {
    document.documentElement.lang = i18n.language?.toLowerCase().startsWith("pt") ? "pt-BR" : "en";
  }, [i18n.language]);

  return (
    <div className="site">
      <a className="skip" href="#conteudo">{t("site.skip")}</a>
      <div className="glow g1" />
      <div className="glow g2" />
      <Nav />
      <main id="conteudo"><Outlet /></main>
      <SiteFooter />
      <a className="fab" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{t("site.cta")}</a>
    </div>
  );
}

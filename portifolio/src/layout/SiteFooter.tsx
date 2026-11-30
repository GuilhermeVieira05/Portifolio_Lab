import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { userData } from "../data/userData";
import { contactChannels } from "../lib/contact";
import { NAV_ITEMS } from "./navItems";

export function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="foot">
      <div className="fg">
        <div>
          <p className="brand" style={{ cursor: "default" }}><span className="dot" />{userData.name}</p>
          <p style={{ color: "var(--mu)", marginTop: 8 }}>{t("site.footTag")}</p>
        </div>
        <div>
          <h3>{t("site.footPages")}</h3>
          {NAV_ITEMS.map((n) => <Link key={n.key} to={n.to}>{t(`site.nav.${n.key}`)}</Link>)}
        </div>
        <div>
          <h3>{t("site.footContact")}</h3>
          {contactChannels().map((c) => <a key={c.key} href={c.href} target="_blank" rel="noopener noreferrer">{c.label}</a>)}
        </div>
      </div>
      <p className="fine">© {new Date().getFullYear()} {userData.name}. {t("site.rights")}</p>
    </footer>
  );
}

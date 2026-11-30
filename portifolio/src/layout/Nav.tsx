import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Btn } from "../ui";
import { whatsappUrl } from "../lib/contact";
import { userData } from "../data/userData";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NAV_ITEMS } from "./navItems";

export function Nav() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-in">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <img className="brand-logo" src="/logo.svg" alt="" width={28} height={28} />
          {userData.name}
        </Link>
        <nav id="menu" aria-label={t("site.navLabel")} className={`links${open ? " open" : ""}`}>
          {NAV_ITEMS.map((n) => (
            <NavLink key={n.key} to={n.to} end={n.to === "/"} className={({ isActive }) => `lk${isActive ? " on" : ""}`} onClick={() => setOpen(false)}>
              {t(`site.nav.${n.key}`)}
            </NavLink>
          ))}
        </nav>
        <LanguageSwitcher />
        <Btn small href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{t("site.cta")}</Btn>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
          {open ? t("site.close") : t("site.menu")}
        </button>
      </div>
    </header>
  );
}

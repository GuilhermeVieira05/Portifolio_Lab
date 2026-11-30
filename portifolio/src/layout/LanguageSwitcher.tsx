import { useTranslation } from "react-i18next";
import { useIsPt } from "../hooks/useL";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const isPt = useIsPt();
  return (
    <div className="langs" role="group" aria-label="Idioma / Language">
      {[
        { code: "pt", label: "PT", on: isPt },
        { code: "en", label: "EN", on: !isPt },
      ].map((l) => (
        <button key={l.code} type="button" className="lg" aria-pressed={l.on} onClick={() => i18n.changeLanguage(l.code)}>
          {l.label}
        </button>
      ))}
    </div>
  );
}

import { useTranslation } from "react-i18next";
import { localize } from "../lib/localized";
import type { LocalizedText } from "../Types/LocalizedText";

/** Devolve uma função que resolve LocalizedText no idioma atual (e re-renderiza ao trocar). */
export function useL() {
  const { i18n } = useTranslation();
  return (text: LocalizedText) => localize(text, i18n.language);
}

export function useIsPt() {
  const { i18n } = useTranslation();
  return i18n.language?.toLowerCase().startsWith("pt") ?? true;
}

import type { LocalizedText } from "../Types/LocalizedText";

/** Qualquer variante de português (pt, pt-BR, pt-PT) usa o texto "pt"; o resto cai em "en". */
export function localize(text: LocalizedText, language: string): string {
  return language?.toLowerCase().startsWith("pt") ? text.pt : text.en;
}

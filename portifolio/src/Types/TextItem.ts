import type { LocalizedText } from "./LocalizedText";

/** Item simples título + descrição (FAQ, etapas do processo). */
export interface TextItem {
  title: LocalizedText;
  description: LocalizedText;
}

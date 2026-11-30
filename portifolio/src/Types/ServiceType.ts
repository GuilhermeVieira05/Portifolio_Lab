import type { LocalizedText } from "./LocalizedText";

export interface ServiceItem {
  iconName: string;
  /** Arte 3D opcional (caminho em /public). Sem ela, o card usa o ícone. */
  image?: string;
  title: LocalizedText;
  description: LocalizedText;
}

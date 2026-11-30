import { useTranslation } from "react-i18next";
import skillsJson from "../data/json/skills.json";
import type { SkillData } from "../Types/SkillType";

export function StackRow({ limit = 12 }: { limit?: number }) {
  const { t } = useTranslation();
  return (
    <div className="row" aria-label={t("site.stackLabel")}>
      {(skillsJson as SkillData[]).slice(0, limit).map((s) => <span key={s.id}>{s.name}</span>)}
    </div>
  );
}

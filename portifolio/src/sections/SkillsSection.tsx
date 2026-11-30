import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FilterChips, Section, SectionHead } from "../ui";
import skillsJson from "../data/json/skills.json";
import type { SkillData } from "../Types/SkillType";
import { resolveSkillIcon } from "../lib/iconRegistry";

const ALL = "__all__";
const ORDER = ["Frontend", "Backend", "Mobile", "Database", "DevOps", "Testing", "Design", "Tools", "Outros"];

export function SkillsSection() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<string>(ALL);
  const skills = skillsJson as SkillData[];

  const groups = useMemo(
    () => ORDER.map((cat) => ({ cat, items: skills.filter((s) => s.category === cat) })).filter((g) => g.items.length),
    [skills],
  );
  const options = [{ value: ALL, label: t("site.all") }, ...groups.map((g) => ({ value: g.cat, label: t(`site.categories.${g.cat}`) }))];
  const shown = filter === ALL ? groups : groups.filter((g) => g.cat === filter);

  return (
    <Section>
      <SectionHead level={1} eyebrow={t("site.skEy")} title={t("site.skillsTitle")} lead={t("site.skillsLead")} />
      <FilterChips label={t("site.filterLabel")} options={options} value={filter} onChange={setFilter} />
      <div>
        {shown.map((g) => (
          <div className="gp" key={g.cat}>
            <h3>{t(`site.categories.${g.cat}`)}</h3>
            <div className="sk">
              {g.items.map((s) => {
                const Icon = resolveSkillIcon(s.iconName);
                return (
                  <span className="t" key={s.id}>
                    <Icon aria-hidden="true" style={{ color: s.color === "#000000" ? "#fff" : s.color }} />
                    {s.name}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

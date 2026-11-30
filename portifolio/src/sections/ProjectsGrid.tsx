import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FilterChips, Section, SectionHead } from "../ui";
import projectsJson from "../data/json/projects.json";
import type { CardType } from "../Types/cardType";
import { ProjectCard } from "./ProjectCard";

const ALL = "__all__";

export function ProjectsGrid() {
  const { t } = useTranslation();
  const projects = projectsJson as CardType[];
  const [filter, setFilter] = useState<string>(ALL);
  // categorias vêm dos dados: criar um projeto de tipo novo no admin já cria o filtro
  const options = useMemo(() => {
    const types = [...new Set(projects.map((p) => p.type))];
    return [{ value: ALL, label: t("site.all") }, ...types.map((v) => ({ value: v, label: t(`site.types.${v}`, { defaultValue: v }) }))];
  }, [projects, t]);
  const shown = filter === ALL ? projects : projects.filter((p) => p.type === filter);

  return (
    <Section from="projetos">
      <SectionHead level={1} eyebrow={t("site.projEy")} title={t("site.projTitle")} lead={t("site.projLead")} />
      <FilterChips label={t("site.filterLabel")} options={options} value={filter} onChange={setFilter} />
      <div className="pg">
        {shown.map((p, i) => <ProjectCard key={p.id} project={p} index={i} layout="third" />)}
      </div>
    </Section>
  );
}

import { useTranslation } from "react-i18next";
import { Btn, Section, SectionHead } from "../ui";
import projectsJson from "../data/json/projects.json";
import type { CardType } from "../Types/cardType";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  const { t } = useTranslation();
  const featured = (projectsJson as CardType[]).filter((p) => p.highlight);
  return (
    <Section from="projetos">
      <SectionHead
        eyebrow={t("site.projEy")}
        title={t("site.featTitle")}
        action={<Btn variant="ghost" to="/projetos">{t("site.featAll")}</Btn>}
      />
      <div className="pg">
        {featured.map((p, i) => <ProjectCard key={p.id} project={p} index={i} layout={i === 0 ? "big" : "half"} />)}
      </div>
    </Section>
  );
}

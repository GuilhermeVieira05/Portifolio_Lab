import { useTranslation } from "react-i18next";
import { Glass, Tag } from "../ui";
import { useL } from "../hooks/useL";
import type { CardType } from "../Types/cardType";

type Props = { project: CardType; index: number; layout?: "half" | "big" | "third" };

const FALLBACK_BARS = [45, 70, 55, 90, 65, 100];

/** Card de projeto: mockup de navegador inclinado com a captura real (ou barras genéricas se não houver imagem). */
export function ProjectCard({ project, index, layout = "half" }: Props) {
  const { t } = useTranslation();
  const l = useL();
  const title = l(project.title);
  const done = project.status.pt === "Finalizado";
  const links = [
    project.siteLink && { href: project.siteLink, label: t("site.linkWeb") },
    project.gitHubLink && { href: project.gitHubLink, label: t("site.see") },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <Glass as="article" className={`pc${layout === "half" ? "" : ` ${layout}`}`}>
      <div className={`cv c${index % 4}`}>
        <div className="shot">
          <div className="bar"><i /><i /><i /></div>
          {project.image ? (
            <div className="ss has" role="img" aria-label={title} style={{ backgroundImage: `url(${project.image})` }} />
          ) : (
            <div className="mk">
              <b>{title}</b>
              <div className="bars">{FALLBACK_BARS.map((h, i) => <s key={i} style={{ height: `${h}%` }} />)}</div>
            </div>
          )}
        </div>
      </div>
      <div className="pb">
        <div className="tags">
          <Tag>{t(`site.types.${project.type}`, { defaultValue: project.type })}</Tag>
          <Tag tone={done ? "ok" : "wip"}>{l(project.status)}</Tag>
        </div>
        <h3>{title}</h3>
        <p>{l(project.description)}</p>
        <p>{project.languages.slice(0, 4).join(" · ")}</p>
        {links.length > 0 && (
          <div className="acts">
            {links.map((k) => <a key={k.href} className="lnk" href={k.href} target="_blank" rel="noopener noreferrer">{k.label} ↗</a>)}
          </div>
        )}
      </div>
    </Glass>
  );
}

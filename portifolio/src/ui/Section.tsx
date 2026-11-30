import type { ReactNode } from "react";

type SectionProps = { id?: string; children: ReactNode };

/** Casca padrão de seção (espaçamento + largura máxima). */
export function Section({ id, children }: SectionProps) {
  return (
    <section className="sec" id={id}>
      <div className="in">{children}</div>
    </section>
  );
}

type SectionHeadProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  /** h1 na página principal da rota, h2 no resto. */
  level?: 1 | 2;
  action?: ReactNode;
};

export function SectionHead({ eyebrow, title, lead, level = 2, action }: SectionHeadProps) {
  const H = level === 1 ? "h1" : "h2";
  return (
    <div className="head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <H className="h2">{title}</H>
        {lead && <p className="hl">{lead}</p>}
      </div>
      {action}
    </div>
  );
}

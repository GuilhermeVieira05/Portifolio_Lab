type TagProps = { tone?: "default" | "ok" | "wip"; children: React.ReactNode };

export function Tag({ tone = "default", children }: TagProps) {
  return <span className={`tg${tone === "default" ? "" : ` ${tone}`}`}>{children}</span>;
}

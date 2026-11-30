import type { ComponentPropsWithoutRef, ElementType } from "react";

type GlassProps<T extends ElementType> = { as?: T } & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Superfície de vidro usada por cards, FAQ, formulário, timeline... Única fonte da classe `.glass`. */
export function Glass<T extends ElementType = "div">(props: GlassProps<T> & { className?: string }) {
  const { as, className = "", ...rest } = props as { as?: ElementType; className?: string };
  const Tag: ElementType = as ?? "div";
  return <Tag className={`glass ${className}`.trim()} {...rest} />;
}

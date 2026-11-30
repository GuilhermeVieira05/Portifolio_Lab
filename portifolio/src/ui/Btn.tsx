import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Common = { variant?: "primary" | "ghost"; small?: boolean; children: ReactNode };
type AsLink = Common & { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;
type AsAnchor = Common & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>;
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement>;

/** Botão do design: link interno (to), link externo (href) ou <button>. */
export function Btn(props: AsLink | AsAnchor | AsButton) {
  const { variant = "primary", small, children, ...rest } = props;
  const className = `btn${variant === "ghost" ? " gh" : ""}${small ? " sm" : ""}`;
  if ("to" in rest) {
    const { to, ...a } = rest;
    return <Link className={className} to={to} {...a}>{children}</Link>;
  }
  if ("href" in rest) {
    return <a className={className} {...rest}>{children}</a>;
  }
  return <button type="button" className={className} {...rest}>{children}</button>;
}

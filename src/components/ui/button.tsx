import type { MouseEventHandler, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/** primary: the one main action in a view. secondary: outlined. tertiary: text only. */
export type ButtonVariant = "primary" | "secondary" | "tertiary";

export interface ButtonProps {
  /** Accessible name, and the visible text unless `children` replaces it. */
  label: string;
  children?: ReactNode;
  variant?: ButtonVariant;
  /** Shows only the icon. */
  iconOnly?: boolean;
  icon?: ReactNode;
  href?: string;
  download?: string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  "aria-haspopup"?: "dialog";
}

/** The portfolio's button. With `href` it renders a link. Its appearance lives in styles/controls.css. */
export function Button({ label, children, variant = "primary", iconOnly = false, icon, href, download, ...props }: ButtonProps) {
  const shared = {
    ...props,
    className: cn("btn", `btn-${variant}`, iconOnly && "btn-icon"),
    ...((iconOnly || children) && { "aria-label": label }),
  };
  const content = <>{icon}{!iconOnly && <span>{children ?? label}</span>}</>;

  if (href === undefined) return <button type="button" {...shared}>{content}</button>;
  // Downloads, mail and external links must not go through the client router.
  if (download !== undefined || !href.startsWith("/")) return <a {...shared} href={href} download={download}>{content}</a>;
  return <Link {...shared} to={href}>{content}</Link>;
}

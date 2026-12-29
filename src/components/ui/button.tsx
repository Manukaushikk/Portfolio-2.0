import type { ComponentProps, ReactNode } from "react";
import { Button as AstryxButton } from "@astryxdesign/core/Button";
import { cn } from "@/lib/utils";

type AstryxProps = ComponentProps<typeof AstryxButton>;

/** primary: the one main action in a view. secondary: outlined. tertiary: text only. */
export type ButtonVariant = "primary" | "secondary" | "tertiary";

export interface ButtonProps extends Omit<AstryxProps, "variant" | "isIconOnly" | "endContent" | "as"> {
  variant?: ButtonVariant;
  /** Shows only the icon; `label` stays the accessible name. */
  iconOnly?: boolean;
  trailingIcon?: ReactNode;
  download?: string;
}

const variants = { primary: "primary", secondary: "secondary", tertiary: "ghost" } as const;

/** The portfolio's button. With `href` it renders a link; its appearance lives in styles/controls.css. */
export function Button({ variant = "primary", iconOnly = false, trailingIcon, href, download, className, ...props }: ButtonProps) {
  // Downloads, mail, phone and external links must not go through the client router.
  const nativeLink = href !== undefined && (download !== undefined || !href.startsWith("/"));

  return (
    <AstryxButton
      {...props}
      {...(download !== undefined && { download })}
      as={nativeLink ? "a" : undefined}
      href={href}
      variant={variants[variant]}
      isIconOnly={iconOnly}
      endContent={trailingIcon}
      className={cn(iconOnly && "is-icon-only", className)}
    />
  );
}

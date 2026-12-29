import { Children, isValidElement, type ButtonHTMLAttributes, type ReactElement, type ReactNode } from "react";
import { Button as AstryxButton } from "@astryxdesign/core/Button";
import { cn } from "@/lib/utils";

type Variant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
type Size = "default" | "sm" | "lg" | "icon";

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "size"> {
  children?: ReactNode;
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

/** Extracts visible text from icon-and-label children for Astryx's required label prop. */
function getTextLabel(node: ReactNode): string {
  return Children.toArray(node).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    if (isValidElement<{ children?: ReactNode }>(child)) return getTextLabel(child.props.children);
    return "";
  }).join("").trim();
}

const variants: Record<Variant, "primary" | "secondary" | "ghost" | "destructive"> = {
  default: "primary",
  destructive: "destructive",
  outline: "secondary",
  secondary: "secondary",
  ghost: "ghost",
  link: "ghost",
};

export function Button({
  children,
  variant = "default",
  size = "default",
  asChild = false,
  className,
  disabled,
  "aria-label": ariaLabel,
  ...props
}: ButtonProps) {
  const child = asChild && children && typeof children === "object" && "props" in children
    ? children as ReactElement<Record<string, unknown>>
    : undefined;
  const childProps = (child?.props ?? {}) as { children?: ReactNode; href?: string; to?: string; target?: string; rel?: string; "aria-label"?: string };
  const content: ReactNode = childProps.children ?? children;
  const href = typeof childProps.href === "string"
    ? childProps.href
    : typeof childProps.to === "string"
      ? childProps.to
      : undefined;
  const label = ariaLabel ?? (getTextLabel(content) || "Action");
  const iconOnly = size === "icon";

  return (
    <AstryxButton
      {...props}
      label={label}
      aria-label={ariaLabel ?? childProps["aria-label"]}
      variant={variants[variant]}
      size={size === "sm" ? "sm" : size === "lg" ? "lg" : "md"}
      isDisabled={disabled}
      isIconOnly={iconOnly}
      icon={iconOnly ? content : undefined}
      href={href}
      target={typeof childProps.target === "string" ? childProps.target : undefined}
      rel={typeof childProps.rel === "string" ? childProps.rel : undefined}
      className={cn(
        "focus-ring",
        variant === "outline" && "border border-input bg-background hover:bg-accent",
        variant === "link" && "h-auto min-h-0 px-0 underline-offset-4 hover:underline",
        className,
      )}
    >
      {iconOnly ? undefined : content}
    </AstryxButton>
  );
}

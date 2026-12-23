import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "light" | "outline-light";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  secondary: "btn-outline",
  light: "btn-light",
  "outline-light": "btn-ghost",
};

const sizes: Record<ButtonSize, string> = {
  sm: "btn-sm",
  md: "min-h-12 px-6",
  lg: "",
};

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export function buttonClasses({ variant = "primary", size = "md", fullWidth, className }: StyleProps) {
  return cn("btn", variants[variant], sizes[size], fullWidth && "w-full", className);
}

type ButtonProps = StyleProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export function Button({
  variant,
  size,
  fullWidth,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, fullWidth, className })} {...rest}>
      {children}
    </button>
  );
}

interface ButtonLinkProps extends StyleProps {
  href: string;
  onClick?: () => void;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant,
  size,
  fullWidth,
  className,
  onClick,
  children,
}: ButtonLinkProps) {
  return (
    <Link href={href} onClick={onClick} className={buttonClasses({ variant, size, fullWidth, className })}>
      {children}
    </Link>
  );
}

interface TextLinkProps {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}

/** Underlined inline link. */
export function TextLink({ href, children, tone = "dark", className, onClick }: TextLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn("link", tone === "light" && "text-white", className)}
    >
      {children}
    </Link>
  );
}

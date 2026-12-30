import type { HTMLAttributes } from "react";

export type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-surface-container-high text-on-surface-variant",
  success: "bg-primary-container text-on-primary-container",
  warning: "bg-secondary-container text-on-secondary-container",
  error: "bg-error-container text-on-error-container",
  info: "bg-secondary-container text-on-secondary-container",
};

/** Small rounded status label. */
export function Badge({
  variant = "default",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-label-small font-medium ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
import type { ButtonHTMLAttributes, ReactNode } from "react";

type CanonicalVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "elevated";

type CanonicalSize = "sm" | "md" | "lg";

/** Canonical variants plus legacy aliases kept for backward compatibility. */
export type ButtonVariant =
  | CanonicalVariant
  | "filled"
  | "filled-tonal"
  | "outlined"
  | "text";

export type ButtonSize = CanonicalSize | "small" | "medium" | "large";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

const variantAlias: Partial<Record<ButtonVariant, CanonicalVariant>> = {
  filled: "primary",
  "filled-tonal": "secondary",
  outlined: "outline",
  text: "ghost",
};

const sizeAlias: Partial<Record<ButtonSize, CanonicalSize>> = {
  small: "sm",
  medium: "md",
  large: "lg",
};

const variantClasses: Record<CanonicalVariant, string> = {
  primary:
    "bg-primary-600 text-on-primary-50 shadow-sm hover:bg-primary-700 hover:shadow-md",
  secondary:
    "bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80",
  outline:
    "border border-outline-variant bg-transparent text-on-surface hover:bg-surface-container-high",
  ghost:
    "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
  danger:
    "bg-error-600 text-white shadow-sm hover:bg-error-700 hover:shadow-md",
  elevated: "bg-surface text-on-surface shadow-sm hover:shadow-md",
};

const sizeClasses: Record<CanonicalSize, string> = {
  sm: "px-3 py-1.5 text-label-medium rounded-md",
  md: "px-4 py-2 text-label-medium rounded-lg",
  lg: "px-6 py-3 text-body-large rounded-lg",
};

const base =
  "inline-flex items-center justify-center font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  children,
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const resolvedVariant = variantAlias[variant] ?? (variant as CanonicalVariant);
  const resolvedSize = sizeAlias[size] ?? (size as CanonicalSize);

  return (
    <button
      type={type}
      className={`${base} ${variantClasses[resolvedVariant]} ${sizeClasses[resolvedSize]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg
            className="animate-spin h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
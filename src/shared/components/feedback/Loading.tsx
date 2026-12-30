type SpinnerSize = "sm" | "md" | "lg";

interface SpinnerProps {
  size?: SpinnerSize;
  label?: string;
  className?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-12 w-12",
};

/**
 * Indeterminate loading indicator. Wrap it in a centering container when a
 * full-width loading state is needed.
 */
export function Loading({ size = "md", label, className = "" }: SpinnerProps) {
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      role="status"
      aria-live="polite"
    >
      <div
        className={`animate-spin rounded-full border-4 border-primary-600 border-t-transparent ${sizeClasses[size]}`}
        aria-hidden="true"
      />
      {label && <span className="ml-2 text-sm text-outline">{label}</span>}
    </div>
  );
}
/** @deprecated use Loading instead. */
export const Spinner = Loading;

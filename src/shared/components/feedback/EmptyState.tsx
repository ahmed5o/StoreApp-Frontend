import type { ReactNode } from "react";
import { StateMessage } from "./StateMessage";

export interface EmptyStateProps {
  title?: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/** Consistent empty-data state built on the shared message box. */
export function EmptyState({
  title = "Nothing here yet",
  children,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <StateMessage variant="empty" title={title} className={className}>
      {children}
      {action && <div className="mt-3">{action}</div>}
    </StateMessage>
  );
}
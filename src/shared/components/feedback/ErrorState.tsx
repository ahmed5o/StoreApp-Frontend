import type { ReactNode } from "react";
import { StateMessage } from "./StateMessage";

export interface ErrorStateProps {
  title?: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/** Consistent error state built on the shared message box. */
export function ErrorState({
  title = "Something went wrong",
  children,
  action,
  className = "",
}: ErrorStateProps) {
  return (
    <StateMessage variant="error" title={title} className={className}>
      {children}
      {action && <div className="mt-3">{action}</div>}
    </StateMessage>
  );
}
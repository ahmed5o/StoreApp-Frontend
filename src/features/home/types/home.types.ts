import type { LucideIcon } from "lucide-react";

export interface HomeCategory {
  title: string;
  description: string;
  to: string;
  icon: LucideIcon;
  number: string;
}

export interface HomeBenefit {
  icon: LucideIcon;
  title: string;
  description: string;
}
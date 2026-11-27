import type { ComponentType, SVGProps } from "react";

export interface AccountLink {
  id: number;
  label: string;
  icon: ComponentType<SVGProps<SVGElement>>;
  href: string;
  end?: boolean;
}

export interface PersonalInfo {
  id: number;
  label: string;
  value: string;
}

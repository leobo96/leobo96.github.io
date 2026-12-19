// Types shared by site layout components.
// Kept here so layout components never import from site modules.

import type { Theme } from "./theme";
export type { Theme };

export type NavId =
  | "home"
  | "about"
  | "projects"
  | "notes"
  | "stack"
  | "reading"
  | "letture";

export type ThemeToggleProps = {
  theme: Theme;
  onToggleTheme: () => void;
  placement?: "rail" | "bar";
};

export type SiteHeaderProps = {
  activeId: NavId;
  theme: Theme;
  railExpanded: boolean;
  onToggleTheme: () => void;
  onToggleRail: () => void;
  onNavigate: (id: NavId) => void;
  topbar: boolean;
  navItems: readonly { id: NavId; label: string }[];
  aboutLinks: readonly { label: string; href: string }[];
  signature: { mark: string; note: string };
};

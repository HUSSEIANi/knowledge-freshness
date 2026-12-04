export const sections = [
  { label: "Today", href: "/", icon: "◈" },
  { label: "Library", href: "/library", icon: "▤" },
  { label: "Import", href: "/import", icon: "↥" },
  { label: "Analytics", href: "/analytics", icon: "▥" },
  { label: "Settings", href: "/settings", icon: "⚙" },
] as const;

export type SectionHref = (typeof sections)[number]["href"];
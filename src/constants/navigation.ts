import {
  BarChart3,
  Building2,
  CalendarDays,
  ClipboardList,
  FolderKanban,
  HandCoins,
  LayoutDashboard,
  Shield,
  UserRound,
} from "lucide-react";

export const navigationItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/applications", label: "Applications", icon: ClipboardList },
  { href: "/organizations", label: "Organizations", icon: Building2 },
  { href: "/donations", label: "Donations", icon: HandCoins },
  { href: "/profile", label: "Profile", icon: UserRound },
  { href: "/admin", label: "Admin", icon: Shield },
  { href: "/dashboard#analytics", label: "Analytics", icon: BarChart3 },
];

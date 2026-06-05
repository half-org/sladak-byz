import {
  Compass,
  Inbox,
  LayoutGrid,
  Plug,
  ReceiptText,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { Bilingual } from "@/lib/mock";

export type NavItem = {
  href: string;
  icon: LucideIcon;
  label: Bilingual;
  badge?: "inbox";
};

export const cockpitNav: NavItem[] = [
  { href: "/app", icon: LayoutGrid, label: { en: "Overview", cs: "Přehled" } },
  { href: "/app/inbox", icon: Inbox, label: { en: "Approvals", cs: "Schvalování" }, badge: "inbox" },
  { href: "/app/runway", icon: TrendingUp, label: { en: "Runway", cs: "Runway" } },
  { href: "/app/tax", icon: ReceiptText, label: { en: "Tax & VAT", cs: "Daně a DPH" } },
  { href: "/app/cfo", icon: Compass, label: { en: "CFO workspace", cs: "CFO prostor" } },
  { href: "/app/integrations", icon: Plug, label: { en: "Integrations", cs: "Integrace" } },
];
